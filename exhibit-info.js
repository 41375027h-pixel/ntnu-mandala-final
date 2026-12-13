/* STEP 5B: 3D 展品互動標籤與作品介紹視窗控制模組（不依賴 Three.js） */
"use strict";
(() => {
  const DATA_URL = "exhibit-info.json?v=20261212-step5b-r4";

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  // Segment/triangle occlusion in world XYZ, including non-colliding white trims.
  const sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  function blockers(data) {
    return data.parts.filter(p=>p.kind!=="light").map(p=>{
      const min=[0,1,2].map(k=>Math.min(...p.verts.map(v=>v[k])));
      const max=[0,1,2].map(k=>Math.max(...p.verts.map(v=>v[k])));
      return {min,max,tri:p.tris.map(t=>t.map(i=>p.verts[i]))};
    });
  }
  function lineOfSight(eye,target,parts) {
    const d=sub(target,eye);
    for(const p of parts) {
      let lo=.005, hi=.99;
      for(let k=0;k<3;k++){
        if(Math.abs(d[k])<1e-9){if(eye[k]<p.min[k]-1e-6||eye[k]>p.max[k]+1e-6){lo=1;hi=0;break;}}
        else {const a=(p.min[k]-eye[k])/d[k],b=(p.max[k]-eye[k])/d[k];lo=Math.max(lo,Math.min(a,b));hi=Math.min(hi,Math.max(a,b));}
      }
      if(lo>hi)continue;
      for(const [a,b,c] of p.tri) {
        const e1=sub(b,a),e2=sub(c,a),h=cross(d,e2),det=dot(e1,h);
        if(Math.abs(det)<1e-9)continue;
        const q=sub(eye,a),u=dot(q,h)/det;if(u<0||u>1)continue;
        const r=cross(q,e1),v=dot(d,r)/det;if(v<0||u+v>1)continue;
        const t=dot(e2,r)/det;if(t>.005&&t<.99)return false;
      }
    }
    return true;
  }
  function computeAnchorPositions(item) {
    const e=item.entry,a=item.anchor,b=e.infoBounds;
    if(!b)return [];
    if(!e.isSculpture){
      const f=e.infoFace;
      if(!f||!Number.isFinite(f.n1))return [];
      const span=f.z1-f.z0,points=[];
      // The below-frame label is preferred. Additional anchors on the visible
      // lower/central image handle near views and partial visibility.
      const heights=[Math.max(a.floorZ+.25,f.z0-.16),f.z0+span*.22,f.z0+span*.46];
      for(const z of heights)for(const frac of [.5,.25,.75,.10,.90]){
        const u=f.u0+(f.u1-f.u0)*frac,n=f.n1+.12;
        points.push([f.rx*u+f.nx*n,f.ry*u+f.ny*n,z]);
      }
      return points;
    }
    const [nx,ny]=a.normal,c=b.min.map((v,k)=>(v+b.max[k])/2);
    const front=Math.abs(nx)*(b.max[0]-b.min[0])/2+Math.abs(ny)*(b.max[1]-b.min[1])/2+.10;
    const main=clamp(b.min[2]+.35,a.floorZ+.85,a.floorZ+1.35);
    if(["12","13","14","15"].includes(e.id)){
      const sx=c[0]+nx*front,sy=c[1]+ny*front;
      const heights=[main,clamp(a.floorZ+1.30,b.min[2]+.15,b.max[2]-.08),clamp(a.floorZ+1.65,b.min[2]+.15,b.max[2]-.08)];
      return heights.flatMap(z=>[0,-.25,.25].map(u=>[sx+ny*u,sy-nx*u,z]));
    }
    return [[c[0]+nx*front,c[1]+ny*front,main]];
  }

  function create(options) {
    const { room, canvas, project, data: world, onOpen, onClose, onDataReady } = options;
    const occluders = blockers(world);
    const labelLayer = document.createElement("div");
    labelLayer.className = "exhibit-label-layer";
    labelLayer.setAttribute("aria-label", "展品說明牌");
    room.append(labelLayer);

    // 建立單一介紹視窗 DOM
    const backdrop = document.createElement("div");
    backdrop.className = "exhibit-modal-backdrop";
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <article class="exhibit-modal" role="dialog" aria-modal="true" aria-labelledby="exhibit-modal-title">
        <header class="exhibit-modal__header">
          <div>
            <div class="exhibit-modal__eyebrow" id="exhibit-modal-eyebrow"></div>
            <h2 class="exhibit-modal__title" id="exhibit-modal-title"></h2>
            <p class="exhibit-modal__origin" id="exhibit-modal-origin"></p>
          </div>
          <button type="button" class="exhibit-modal__close" aria-label="關閉作品介紹">×</button>
        </header>
        <div class="exhibit-modal__body" tabindex="0">
          <div class="exhibit-modal__photos"></div>
          <section aria-label="館藏基本資料">
            <h3 class="exhibit-modal__section-title">館藏基本資料</h3>
            <table class="exhibit-modal__table">
              <tbody id="exhibit-modal-meta"></tbody>
            </table>
          </section>
          <section aria-label="歷史背景">
            <h3 class="exhibit-modal__section-title">歷史背景</h3>
            <p class="exhibit-modal__prose" id="exhibit-modal-history"></p>
          </section>
          <section aria-label="美術觀察">
            <h3 class="exhibit-modal__section-title">美術觀察</h3>
            <p class="exhibit-modal__prose" id="exhibit-modal-observation"></p>
          </section>
          <p class="exhibit-modal__notice" id="exhibit-modal-notice"></p>
        </div>
        <footer class="exhibit-modal__footer">
          <button type="button" class="exhibit-modal__continue">關閉介紹，繼續參觀</button>
        </footer>
      </article>
    `;
    document.body.append(backdrop);

    const modalEl = backdrop.querySelector(".exhibit-modal");
    const closeBtn = backdrop.querySelector(".exhibit-modal__close");
    const continueBtn = backdrop.querySelector(".exhibit-modal__continue");
    const bodyEl = backdrop.querySelector(".exhibit-modal__body");
    const eyebrowEl = backdrop.querySelector("#exhibit-modal-eyebrow");
    const titleEl = backdrop.querySelector("#exhibit-modal-title");
    const originEl = backdrop.querySelector("#exhibit-modal-origin");
    const photosEl = backdrop.querySelector(".exhibit-modal__photos");
    const metaBodyEl = backdrop.querySelector("#exhibit-modal-meta");
    const historyEl = backdrop.querySelector("#exhibit-modal-history");
    const observationEl = backdrop.querySelector("#exhibit-modal-observation");
    const noticeEl = backdrop.querySelector("#exhibit-modal-notice");

    let openState = false;
    let exhibitionTitle = "走進曼荼羅";
    let globalNotice = "";
    const labelItems = [];

    function stopBg(e) {
      e.stopPropagation();
    }
    for (const evt of ["pointerdown", "pointermove", "mousedown", "touchstart", "touchmove", "wheel"]) {
      modalEl.addEventListener(evt, stopBg);
    }

    function open(item) {
      eyebrowEl.textContent = `${exhibitionTitle} · 展品 ${item.number}`;
      titleEl.textContent = item.groupTitle || item.fullTitle;
      if(item.id.startsWith("09-"))eyebrowEl.textContent += " · "+item.title;
      originEl.textContent = item.origin;

      photosEl.replaceChildren();
      for(const image of item.images){
        const figure=document.createElement("figure"); figure.className="exhibit-modal__figure";
        const img=document.createElement("img");img.className="exhibit-modal__image";
        img.src=image.src;img.alt=image.alt||item.fullTitle;img.decoding="async";
        const caption=document.createElement("figcaption");caption.className="exhibit-modal__caption";caption.textContent=image.caption;
        const source=document.createElement("div");source.className="exhibit-modal__source";
        source.textContent=image.sourceLabel+(image.sourceUrl?`（${image.sourceUrl}）`:"");
        figure.append(img,caption,source);photosEl.append(figure);
      }

      metaBodyEl.innerHTML = "";
      for (const row of item.metadata) {
        const tr = document.createElement("tr");
        const th = document.createElement("th");
        th.scope = "row";
        th.textContent = row.label;
        const td = document.createElement("td");
        td.textContent = row.value;
        tr.append(th, td);
        metaBodyEl.append(tr);
      }

      historyEl.textContent = item.history;
      observationEl.textContent = item.artObservation;
      noticeEl.textContent = item.notice || globalNotice;

      openState = true;
      backdrop.hidden = false;
      bodyEl.scrollTop = 0;
      if (typeof onOpen === "function") onOpen(item);
      closeBtn.focus({ preventScroll: true });
    }

    function close(opts = {}) {
      if (!openState) return;
      openState = false;
      backdrop.hidden = true;
      if (typeof onClose === "function") onClose(opts);
    }

    closeBtn.addEventListener("click", () => close());
    continueBtn.addEventListener("click", () => close());
    backdrop.addEventListener("pointerdown", e => {
      e.stopPropagation();
      if (e.target === backdrop) close();
    });

    window.addEventListener("keydown", e => {
      if (!openState) return;
      if (e.code === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        close();
      }
    }, true);

    function buildLabels(data) {
      exhibitionTitle = data.exhibitionTitle || exhibitionTitle;
      globalNotice = data.notice || "";
      labelLayer.innerHTML = "";
      labelItems.length = 0;

      const groups=new Map(data.exhibits.map(e=>[e.id,e]));
      for(const entry of globalThis.MuseumExhibits.entries){
        const group=groups.get(entry.id.split("-")[0]);
        if(!group)throw new Error("Missing exhibit information "+entry.id);
        const spot=world.spots.find(s=>s[0]===entry.title);
        if(!spot)throw new Error("Missing viewing spot "+entry.id);
        const dx=spot[2]-entry.x,dy=spot[3]-entry.y,len=Math.hypot(dx,dy);
        const normal=entry.isSculpture&&!["12","13","14","15"].includes(entry.id)&&len>.05?[dx/len,dy/len]:[Math.sin(entry.yaw),Math.cos(entry.yaw)];
        const item={...group,id:entry.id,number:entry.id,entry,
          title:entry.id.startsWith("09-")?entry.title.slice(entry.id.length+1):group.title,
          fullTitle:entry.id.startsWith("09-")?entry.title:group.fullTitle,
          groupTitle:entry.id.startsWith("09-")?group.fullTitle:null,
          anchor:{level:entry.level,floorZ:entry.level===2?4.468:0,normal,minDist:.35,maxDist:11.5}};

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "exhibit-label";
        btn.hidden = true;
        btn.dataset.exhibitId = item.id;
        btn.setAttribute("aria-label", `${item.fullTitle}，${item.cta}`);

        const head = document.createElement("span");
        head.className = "exhibit-label__head";

        const num = document.createElement("span");
        num.className = "exhibit-label__num";
        num.textContent = item.number;

        const title = document.createElement("span");
        title.className = "exhibit-label__title";
        title.textContent = item.title;

        const cta = document.createElement("span");
        cta.className = "exhibit-label__cta";
        cta.textContent = item.cta || "點擊查看作品介紹";

        head.append(num, title);
        btn.append(head, cta);

        // 阻止冒泡至 #world，避免點擊或觸控標籤時觸發展場拖曳旋轉
        for (const evt of ["pointerdown", "mousedown", "touchstart"]) {
          btn.addEventListener(evt, e => e.stopPropagation());
        }
        btn.addEventListener("click", e => {
          e.preventDefault();
          e.stopPropagation();
          open(item);
        });

        labelLayer.append(btn);
        labelItems.push({ item, btn });
      }
      if (typeof onDataReady === "function") onDataReady();
    }

    fetch(DATA_URL)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(buildLabels)
      .catch(err => {
        console.warn("[ExhibitInfo] 無法載入展品介紹資料:", err);
      });

    function update(state) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const candidates=[];
      for(const {item,btn} of labelItems){
        btn.hidden=true;
        const a=item.anchor, e=item.entry;
        if(state.floor!==a.level||Math.abs(state.player.z-a.floorZ)>.85)continue;
        const f=e.infoFace;
        if(!e.isSculpture&&(!f||state.eye[0]*f.nx+state.eye[1]*f.ny<=f.n1+.08))continue;
        const positions=computeAnchorPositions(item), visible=[];
        for(const pt of positions){
          const dist=Math.hypot(...sub(pt,state.eye));
          if(dist<a.minDist||dist>a.maxDist)continue;
          const p=project(pt,state.eye,state.yaw,state.pitch);
          if(!p||p[0]<12||p[0]>width-12||p[1]<12||p[1]>height-12)continue;
          visible.push({p,dist,pt});
        }
        if(visible.length)candidates.push({btn,visible,dist:visible[0].dist});
      }
      // Nearest label wins if screen rectangles overlap; walking closer reveals others.
      const placed=[];
      for(const {btn,visible,dist} of candidates.sort((a,b)=>a.dist-b.dist)){
        const scale=clamp(4.2/dist,.76,1.05);
        btn.hidden=false;
        let ok=false;
        // Try all visible anchors before suppressing overlapping plates.
        for(const v of visible){
          const p=v.p;
          const w=btn.offsetWidth*scale,h=btn.offsetHeight*scale;
          if(w>width||h>height)continue;
          const x=clamp(p[0],w/2+2,width-w/2-2),y=clamp(p[1],h/2+2,height-h/2-2);
          const rect=[x-w/2,y-h/2,x+w/2,y+h/2];
          if(placed.some(q=>rect[0]<q[2]+4&&rect[2]>q[0]-4&&rect[1]<q[3]+4&&rect[3]>q[1]-4))continue;
          if(!lineOfSight(state.eye,v.pt,occluders))continue;
          btn.style.transform=`translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          placed.push(rect);ok=true;break;
        }
        btn.hidden=!ok;
      }
    }

    return {
      update,
      openById(id) {
        const found = labelItems.find(x => String(x.item.id) === String(id));
        if (found) open(found.item);
      },
      close,
      isOpen: () => openState,
    };
  }

  globalThis.MuseumExhibitInfo = { create };
})();

