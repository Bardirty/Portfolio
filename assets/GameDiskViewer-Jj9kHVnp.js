import{r as j,j as t}from"./index-rbQgTstl.js";import{S as O,P as Y,W as Z,R as A,M as J,F as D,C as K,a as Q,b as _,B as $,c as ee,d as te,V as k,e as ne}from"./three.module-DUBZUvQK.js";function se({game:i,onClose:X}){const R=j.useRef(null),w=j.useRef(!1);return j.useEffect(()=>{const o=R.current,p=new O,v=new Y(45,o.clientWidth/o.clientHeight,.1,20);v.position.z=4;const a=new Z({alpha:!0,antialias:!0});a.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),a.setSize(o.clientWidth,o.clientHeight),o.appendChild(a.domElement);const z=new A(.28,1.38,128);z.rotateX(-Math.PI/2);const x=new J({map:null,side:D});let y,S=!1;const r=new Image;r.onload=()=>{if(S)return;const e=768,c=document.createElement("canvas");c.width=e,c.height=e;const s=c.getContext("2d"),l=r.naturalWidth,d=r.naturalHeight;s.fillStyle=i.coverStyle==="transparent"?"#47704c":"#101925",s.fillRect(0,0,e,e);const h=Math.max(e/l,e/d),T=l*h,G=d*h;s.filter="blur(24px) brightness(0.55)",s.drawImage(r,(e-T)/2,(e-G)/2,T,G),s.filter="none";const V=Math.min(e/l,e/d),B=l*V,F=d*V;s.drawImage(r,(e-B)/2,(e-F)/2,B,F),y=new K(c),y.colorSpace=Q,x.map=y,x.needsUpdate=!0},r.src=i.cover;const b=new _(z,x);b.position.z=.01,p.add(b);const u=new A(.28,1.38,128);u.rotateX(Math.PI/2);const P=u.attributes.position,H=P.count,g=new Float32Array(H*3);for(let e=0;e<H;e++){const c=P.getX(e);let l=-P.getZ(e),d=c;const h=Math.hypot(l,d);g[e*3]=l/h,g[e*3+1]=0,g[e*3+2]=d/h}u.setAttribute("tangent",new $(g,3));const m=new ee({uniforms:{uTime:{value:0},uRotation:{value:0},uR:{value:.9},uD:{value:40},uLightPos:{value:new k(0,0,0)},uEyePos:{value:new k(0,0,0)},uHilite:{value:new te(1,1,.95)}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vTangent;
        varying vec3 vPos;
        attribute vec3 tangent;

        void main() {
          vNormal = normalize(normalMatrix * normal);
          vTangent = normalize(normalMatrix * tangent);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vPos = mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec3 vNormal;
        varying vec3 vTangent;
        varying vec3 vPos;
        uniform float uTime;
        uniform float uR;
        uniform float uD;
        uniform float uRotation;
        uniform vec3 uLightPos;
        uniform vec3 uEyePos;
        uniform vec3 uHilite;

        vec3 blend3(vec3 x) {
          vec3 y = 1.0 - x * x;
          return max(y, vec3(0.0));
        }

        void main() {
          vec3 L = normalize(uLightPos - vPos);
          vec3 V = normalize(uEyePos - vPos);
          vec3 H = normalize(L + V);

          float u = dot(vTangent, H) * uD;
          float w = dot(vNormal, H);
          float w_safe = (abs(w) < 1e-4) ? 1e-4 : w;

          float e = uR * u / w_safe;
          float c = exp(-e * e);

          vec3 anis = uHilite * c * 0.45;

          float absu = abs(u);
          vec3 cdiff = vec3(0.0);

          for (int n = 1; n < 8; n++) {
            float y = 2.0 * absu / float(n) - 1.0;
            cdiff += blend3(vec3(
              4.0 * (y - 0.75),
              4.0 * (y - 0.5),
              4.0 * (y - 0.25)
            ));
          }

          cdiff *= 1.6;

          float NdotL = max(dot(normalize(vNormal), L), 0.0);
          vec3 silver = vec3(0.72, 0.74, 0.76) * (0.6 * NdotL + 0.3);
          vec3 ambient = vec3(0.25, 0.28, 0.32);

          float fres = pow(1.0 - max(dot(normalize(V), normalize(vNormal)), 0.0), 3.0);
          vec3 fresnelCol = vec3(1.0, 1.0, 1.1) * fres * 0.25;

          vec3 color = ambient + silver + cdiff * 0.9 + anis + fresnelCol;

          gl_FragColor = vec4(color, 1.0);
        }
      `,side:D}),M=new _(u,m);M.position.z=-.01,p.add(M);const N=new ne(16777215,1.4);N.position.set(3,4,5),p.add(N);const C=new k;function U(){m.uniforms.uEyePos.value.set(0,0,0),C.copy(N.position).applyMatrix4(v.matrixWorldInverse),m.uniforms.uLightPos.value.copy(C)}let E,L=.04,f={x:.25,y:0,z:0},n={x:.25,y:0,z:0};const W=e=>{m.uniforms.uTime.value=e*.001,U(),w.current?f={x:Math.PI*.5,y:n.y-L*3,z:0}:f={x:.5,y:0,z:n.z+L};const s=.1;n.x+=(f.x-n.x)*s,n.y+=(f.y-n.y)*s,n.z+=(f.z-n.z)*s,b.rotation.set(n.x,n.y,n.z),M.rotation.set(n.x,n.y,n.z),a.render(p,v),E=requestAnimationFrame(W)};W();const q=()=>{v.aspect=o.clientWidth/o.clientHeight,v.updateProjectionMatrix(),a.setSize(o.clientWidth,o.clientHeight)},I=new ResizeObserver(q);return I.observe(o),()=>{I.disconnect(),cancelAnimationFrame(E),a.dispose(),S=!0,r.onload=null,y?.dispose(),z.dispose(),u.dispose(),x.dispose(),m.dispose(),o.contains(a.domElement)&&o.removeChild(a.domElement)}},[i]),t.jsxs("div",{className:"disk-view",children:[t.jsx("button",{type:"button",className:"disk-close",title:"Back to project list","aria-label":"Back to project list",onClick:X,children:"×"}),t.jsxs("div",{className:"disk-content",children:[t.jsx("div",{className:"disk-left",children:t.jsx("div",{ref:R,className:"disk-canvas"})}),t.jsxs("div",{className:"disk-right",children:[t.jsx("div",{className:"disk-title",children:i.title}),t.jsx("div",{className:"disk-description",children:i.description||"No description provided."}),t.jsx("div",{className:"disk-divider"}),i.genre&&t.jsxs("div",{className:"disk-meta",children:[t.jsx("span",{children:"Genre:"})," ",i.genre]}),i.year&&t.jsxs("div",{className:"disk-meta",children:[t.jsx("span",{children:"Year:"})," ",i.year]}),i.isReleased?t.jsx("a",{className:"disk-play",href:i.link,target:"_blank",rel:"noopener noreferrer",onMouseEnter:()=>w.current=!0,onMouseLeave:()=>w.current=!1,children:"Play on itch.io"}):t.jsx("div",{className:"disk-dev-label",children:"In Development"})]})]})]})}export{se as default};
