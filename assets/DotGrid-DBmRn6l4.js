import{E as e,N as t,P as n}from"./index-oaXM0Ppl.js";var r=n(t(),1),i=e(),a=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aMotion;
layout(location = 2) in vec2 aState;

uniform vec2 uResolution;
uniform float uSize;
uniform float uSwell;
uniform float uStretch;
uniform float uGlow;

out vec2 vLocal;
out vec2 vPoint;
out float vLength;
out float vRadius;
out float vEnergy;

void main() {
  float energy = aState.x;
  float radius = 0.5 * uSize * aState.y * (1.0 + uSwell * energy);
  float speed = length(aMotion.zw);
  float angle = speed > 0.001 ? atan(aMotion.w, aMotion.z) : 0.0;
  float axis = floor(angle / 1.5707963 + 0.5) * 1.5707963;
  angle = axis + (angle - axis) * smoothstep(8.0, 70.0, speed);
  vec2 dir = vec2(cos(angle), sin(angle));
  float halfLength = min(uSize * 2.0, speed * uStretch * 0.02);
  float pad = radius * (1.0 + uGlow * energy * 2.5) + 2.0;
  vec2 local = aCorner * vec2(halfLength + pad, pad);
  vec2 point = aMotion.xy + dir * local.x + vec2(-dir.y, dir.x) * local.y;
  vLocal = local;
  vPoint = point;
  vLength = halfLength;
  vRadius = radius;
  vEnergy = energy;
  vec2 clip = point / uResolution * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}
`,o=`#version 300 es
precision highp float;

in vec2 vLocal;
in vec2 vPoint;
in float vLength;
in float vRadius;
in float vEnergy;

uniform vec2 uResolution;
uniform vec3 uBase;
uniform vec3 uActive;
uniform float uGlow;
uniform float uOpacity;
uniform float uFade;
uniform int uShape;

out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  float d;
  if (uShape == 1) {
    float corner = vRadius * 0.3;
    vec2 q = abs(vLocal) - vec2(vLength + vRadius, vRadius) + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    d = length(vec2(max(abs(vLocal.x) - vLength, 0.0), vLocal.y)) - vRadius;
  }
  float aa = max(fwidth(d), 0.0001);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);
  float halo = uGlow * vEnergy * 0.5 * exp(-max(d, 0.0) / max(vRadius * 1.3, 0.6));
  float alpha = body + (1.0 - body) * halo;
  vec3 color = mix(uBase, uActive, clamp(vEnergy * 1.2, 0.0, 1.0));
  float fade = 1.0;
  if (uFade > 0.0) {
    vec2 edge = min(vPoint, uResolution - vPoint) / (uFade * 0.4 * min(uResolution.x, uResolution.y));
    fade = smootherstep01(edge.x) * smootherstep01(edge.y);
  }
  alpha *= uOpacity * fade;
  outColor = vec4(color * alpha, alpha);
}
`,s=e=>{let t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e).trim());if(!t)return[1,1,1];let n=t[1].length===3?t[1].replace(/./g,e=>e+e):t[1];return[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255)},c=e=>{let t=Math.min(1,Math.max(0,e));return t*t*t*(t*(t*6-15)+10)},l=e=>{let t=e-1;return 1+t*t*(2.9*t+1.9)},u=(e,t,n)=>{let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r},d=({dotSize:e=5,gap:t=18,baseColor:n=`#3a3446`,activeColor:d=`#ffffff`,proximity:f=140,strength:p=1,bounce:m=.6,tension:h=.4,returnDuration:g=.8,shockRadius:_=320,shockStrength:v=5,swell:y=.8,stretch:b=.5,glow:x=.5,shape:S=`circle`,fade:C=0,opacity:w=1,intro:T=!0,mouseInteraction:E=!0,clickShock:D=!0,paused:O=!1,dpr:k,className:A=``,style:j})=>{let M=(0,r.useRef)(null),N=(0,r.useRef)(null),P={dotSize:e,gap:t,baseColor:n,activeColor:d,proximity:f,strength:p,bounce:m,tension:h,returnDuration:g,shockRadius:_,shockStrength:v,swell:y,stretch:b,glow:x,shape:S,fade:C,opacity:w,intro:T,mouseInteraction:E,clickShock:D,paused:O,dpr:k},F=(0,r.useRef)(P);return(0,r.useEffect)(()=>{F.current=P}),(0,r.useEffect)(()=>{let e=M.current;if(!e)return;let t=e.getContext(`webgl2`,{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!t)return;let n=t.createProgram();if(t.attachShader(n,u(t,t.VERTEX_SHADER,a)),t.attachShader(n,u(t,t.FRAGMENT_SHADER,o)),t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return;let r={};for(let e of[`uResolution`,`uSize`,`uSwell`,`uStretch`,`uGlow`,`uBase`,`uActive`,`uOpacity`,`uFade`,`uShape`])r[e]=t.getUniformLocation(n,e);let i=t.createVertexArray();t.bindVertexArray(i);let d=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let f=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,f),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,24,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,2,t.FLOAT,!1,24,16),t.vertexAttribDivisor(2,1),t.bindVertexArray(null);let p=window.matchMedia(`(prefers-reduced-motion: reduce)`),m=p.matches,h=()=>{m=p.matches,H()},g={width:0,height:0,left:0,top:0,ratio:1},_={key:``,base:[1,1,1],accent:[1,1,1]},v={count:0,cols:1,rows:1,cell:1,centerX:0,centerY:0,reach:1},y=new Float32Array,b=new Float32Array,x=new Float32Array,S=new Float32Array,C=new Float32Array,w=new Float32Array,T=new Float32Array,E=new Float32Array,D={x:0,y:0,vx:0,vy:0,time:0,inside:!1,presence:0},O=[],k=F.current.intro&&!m?-1:null,A=!0,j=0,P=0,I=()=>{let{dotSize:e,gap:n}=F.current,r=Math.max(2,e+n),i=Math.max(1,Math.floor((g.width+n)/r)),a=Math.max(1,Math.floor((g.height+n)/r)),o=(g.width-(i*r-n))/2+e/2,s=(g.height-(a*r-n))/2+e/2,c=i*a;y=new Float32Array(c*2),b=new Float32Array(c*2),x=new Float32Array(c*2),S=new Float32Array(c*2),C=new Float32Array(c*2),w=new Float32Array(c*4),T=new Float32Array(c),E=new Float32Array(c*6);for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=(e*i+t)*2;y[n]=o+t*r,y[n+1]=s+e*r}Object.assign(v,{count:c,cols:i,rows:a,cell:r,centerX:g.width/2,centerY:g.height/2,reach:Math.hypot(g.width,g.height)/2}),t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,E.byteLength,t.DYNAMIC_DRAW)},L=()=>{let t=e.getBoundingClientRect(),n=Math.min(F.current.dpr??window.devicePixelRatio??1,1.5),r=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));Object.assign(g,{width:r,height:i,left:t.left,top:t.top,ratio:n}),e.width=Math.round(r*n),e.height=Math.round(i*n),I(),z(performance.now())},R=(e,t)=>{let n=F.current,r=+!m,i=1-.85*Math.min(1,Math.max(0,n.bounce)),a=4/(i*Math.max(.2,n.returnDuration)),o=a*a,s=2*i*a,l=Math.max(1,n.proximity),u=Math.sqrt(D.vx*D.vx+D.vy*D.vy),d=n.mouseInteraction&&D.inside?6500*Math.tanh(u/900)*n.strength*r:0,f=u>.001?D.vx/u:0,p=u>.001?D.vy/u:0,h=v.cell*1.4,g=O.map(e=>{let i=(t-e.start)/1e3*650,a=c(1-i/Math.max(1,n.shockRadius));return{...e,front:i,amplitude:a*n.shockStrength*v.cell*.24*r}}),_=(Math.max(0,n.tension)*900)**2/(v.cell*v.cell),E=Math.sqrt(_)*.06,k=Math.sqrt(o+8*_)+s+8*E,A=Math.min(24,Math.max(1,Math.ceil(e/Math.min(1/120,1.2/k)))),j=e/A;for(let e=0;e<v.count;e++){let t=e*2,n=y[t],r=y[t+1],i=0,a=0;if(d>0){let e=n+b[t]-D.x,o=r+b[t+1]-D.y,s=Math.sqrt(e*e+o*o);if(s<l){let t=c(1-s/l)*d,n=s>.001?e/s:0,r=s>.001?o/s:0;i+=t*(f+n*.6),a+=t*(p+r*.6)}}let s=0,u=0,m=0,_=0;for(let e of g){if(e.amplitude<=0)continue;let t=n-e.x,c=r-e.y,l=Math.sqrt(t*t+c*c),d=(l-e.front)/h;if(Math.abs(d)<3&&l>.001){let n=t/l,r=c/l,f=Math.exp(-d*d),p=e.amplitude*f,g=e.amplitude*2*d*f/h*650;s+=n*p,u+=r*p,m+=n*g,_+=r*g,i+=n*p*o*.35,a+=r*p*o*.35}}S[t]=i,S[t+1]=a;let v=e*4;w[v]=s,w[v+1]=u,w[v+2]=m,w[v+3]=_}let{cols:M,rows:N}=v,P=M*2;for(let e=0;e<A;e++){for(let e=0;e<N;e++)for(let t=0;t<M;t++){let n=(e*M+t)*2,r=S[n]-o*b[n]-s*x[n],i=S[n+1]-o*b[n+1]-s*x[n+1];if(_>0){let a=-4*b[n],o=-4*b[n+1],s=-4*x[n],c=-4*x[n+1];t>0&&(a+=b[n-2],o+=b[n-1],s+=x[n-2],c+=x[n-1]),t<M-1&&(a+=b[n+2],o+=b[n+3],s+=x[n+2],c+=x[n+3]),e>0&&(a+=b[n-P],o+=b[n-P+1],s+=x[n-P],c+=x[n-P+1]),e<N-1&&(a+=b[n+P],o+=b[n+P+1],s+=x[n+P],c+=x[n+P+1]),r+=_*a+E*s,i+=_*o+E*c}C[n]=x[n]+r*j,C[n+1]=x[n+1]+i*j}for(let e=0;e<b.length;e++)x[e]=C[e],b[e]+=x[e]*j}for(let e=0;e<v.count;e++){let t=e*2,n=e*4,r=x[t]+w[n+2],i=x[t+1]+w[n+3],a=b[t]+w[n],o=b[t+1]+w[n+1];T[e]=Math.min(1,Math.sqrt(r*r+i*i)/380*.85+Math.sqrt(a*a+o*o)/(v.cell*2.2)*.35)}for(let e=O.length-1;e>=0;e--)g[e].front>n.shockRadius+h*3&&O.splice(e,1);let I=1-Math.exp(-e/.08);D.vx-=D.vx*I,D.vy-=D.vy*I;let L=n.mouseInteraction&&D.inside?1:0;D.presence+=(L-D.presence)*(1-Math.exp(-e/.2))},z=a=>{let o=F.current,u=Math.max(1,o.proximity),d=(k===null?1/0:k<0?0:(a-k)/1e3)*v.reach*1.25,p=v.cell*4;for(let e=0;e<v.count;e++){let t=e*2,n=e*4,r=y[t]+b[t]+w[n],i=y[t+1]+b[t+1]+w[n+1],a=T[e];if(D.presence>.001){let e=r-D.x,t=i-D.y,n=Math.sqrt(e*e+t*t);n<u&&(a=Math.max(a,c(1-n/u)*.4*D.presence))}let o=1;if(k!==null){let e=Math.hypot(y[t]-v.centerX,y[t+1]-v.centerY),n=Math.min(1,Math.max(0,(d-e)/p));o=n>=1?1:Math.max(0,l(n)),a=Math.max(a,Math.sin(n*Math.PI)*.6)}let s=e*6;E[s]=r,E[s+1]=i,E[s+2]=x[t]+w[n+2],E[s+3]=x[t+1]+w[n+3],E[s+4]=a,E[s+5]=o}let h=`${o.baseColor}|${o.activeColor}`;h!==_.key&&(_.key=h,_.base=s(o.baseColor),_.accent=s(o.activeColor));let S=_.base,C=_.accent;t.viewport(0,0,e.width,e.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.useProgram(n),t.uniform2f(r.uResolution,g.width,g.height),t.uniform1f(r.uSize,Math.max(.5,o.dotSize)),t.uniform1f(r.uSwell,m?0:Math.max(0,o.swell)),t.uniform1f(r.uStretch,m?0:Math.max(0,o.stretch)),t.uniform1f(r.uGlow,Math.max(0,o.glow)),t.uniform3f(r.uBase,S[0],S[1],S[2]),t.uniform3f(r.uActive,C[0],C[1],C[2]),t.uniform1f(r.uOpacity,Math.min(1,Math.max(0,o.opacity))),t.uniform1f(r.uFade,Math.min(1,Math.max(0,o.fade))),t.uniform1i(r.uShape,+(o.shape===`square`)),t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferSubData(t.ARRAY_BUFFER,0,E),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,v.count),t.bindVertexArray(null)},B=e=>{if(O.length)return!1;if(k!==null){if(k<0||(e-k)/1e3<1.6)return!1;k=null}if(Math.abs(D.vx)+Math.abs(D.vy)>1)return!1;let t=F.current.mouseInteraction&&D.inside?1:0;if(Math.abs(t-D.presence)>.002)return!1;for(let e=0;e<b.length;e++)if(Math.abs(b[e])>.02||Math.abs(x[e])>.5)return!1;return!0},V=e=>{if(j=0,F.current.paused||!A)return;k!==null&&k<0&&(k=e);let t=Math.min(.05,(e-P)/1e3||0);P=e,R(t,e),z(e),B(e)||(j=requestAnimationFrame(V))},H=()=>{j||F.current.paused||!A||(P=performance.now(),j=requestAnimationFrame(V))},U=e=>[e.clientX-g.left,e.clientY-g.top],W=e=>{if(!F.current.mouseInteraction)return;let[t,n]=U(e),r=t>=0&&n>=0&&t<=g.width&&n<=g.height,i=e.timeStamp||performance.now();if(r&&D.inside&&D.time){let e=Math.max(4,i-D.time)/1e3,r=(t-D.x)/e,a=(n-D.y)/e;D.vx+=(r-D.vx)*.6,D.vy+=(a-D.vy)*.6}else D.vx=0,D.vy=0;D.x=t,D.y=n,D.time=i,(r!==D.inside||r)&&(D.inside=r,H())},G=()=>{D.inside=!1,D.time=0,H()},K=e=>{e.relatedTarget||G()},q=e=>{if(!F.current.clickShock||m)return;let[t,n]=U(e);t<0||n<0||t>g.width||n>g.height||(O.push({x:t,y:n,start:performance.now()}),O.length>6&&O.shift(),H())};window.addEventListener(`pointermove`,W,{passive:!0}),window.addEventListener(`pointerdown`,q,{passive:!0}),window.addEventListener(`pointerout`,K),window.addEventListener(`blur`,G),p.addEventListener?.(`change`,h);let J=new ResizeObserver(()=>{L(),H()});J.observe(e);let Y=new IntersectionObserver(([e])=>{A=e.isIntersecting,A&&H()});Y.observe(e);let X=()=>{document.hidden?(cancelAnimationFrame(j),j=0):H()};return document.addEventListener(`visibilitychange`,X),L(),H(),N.current={rebuild:()=>{I(),z(performance.now()),H()},refresh:()=>{z(performance.now()),H()}},()=>{cancelAnimationFrame(j),J.disconnect(),Y.disconnect(),window.removeEventListener(`pointermove`,W),window.removeEventListener(`pointerdown`,q),window.removeEventListener(`pointerout`,K),window.removeEventListener(`blur`,G),p.removeEventListener?.(`change`,h),document.removeEventListener(`visibilitychange`,X),t.deleteBuffer(d),t.deleteBuffer(f),t.deleteVertexArray(i),t.deleteProgram(n),N.current=null}},[]),(0,r.useEffect)(()=>{N.current?.rebuild()},[e,t]),(0,r.useEffect)(()=>{N.current?.refresh()},[n,d,y,b,x,S,C,w,O,f,E]),(0,i.jsx)(`div`,{className:`dot-grid ${A}`.trim(),style:j,children:(0,i.jsx)(`canvas`,{ref:M,className:`dot-grid__canvas`})})};export{d as default};