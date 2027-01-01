// 《节点弦》宣传片 · 排版探针入口：仅用于核验，不参与成片渲染
// 检查项：越出画面 / 被祖先裁切 / 越出横向安全区 / 正文压入字幕区 / 文字互相重叠
import React, {useEffect, useState} from 'react';
import {Composition, AbsoluteFill, continueRender, delayRender, registerRoot} from 'remotion';
import {W, H, FPS} from './theme';
import {NsFilm, nsTotal} from './nsfilm/NsFilm';
import {ns} from './content/ns';
import {useAssetsReady} from './lib/tex';

const SAFE_L = 120;
const SAFE_R = 1800;
const BODY_BOTTOM = 826;

const hasText = (el) => {
  for (const n of el.childNodes) {
    if (n.nodeType === 3 && n.textContent.trim().length > 0) return true;
  }
  return false;
};

const rectOf = (el) => {
  const r = el.getBoundingClientRect();
  return {l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height};
};

const inkOf = (el) => {
  try {
    const rg = document.createRange();
    rg.selectNodeContents(el);
    const rects = Array.from(rg.getClientRects());
    if (rects.length) {
      const l = Math.min(...rects.map((x) => x.left));
      const t = Math.min(...rects.map((x) => x.top));
      const rr = Math.max(...rects.map((x) => x.right));
      const b = Math.max(...rects.map((x) => x.bottom));
      return {l, t, r: rr, b, w: rr - l, h: b - t};
    }
  } catch (e) {
    /* 忽略 */
  }
  return rectOf(el);
};

const opacityOf = (el) => {
  let o = 1;
  for (let q = el; q && q !== document.body; q = q.parentElement) {
    const cs = getComputedStyle(q);
    if (cs.visibility === 'hidden' || cs.display === 'none') return 0;
    const v = parseFloat(cs.opacity);
    if (!Number.isNaN(v)) o *= v;
    const qr = q.getBoundingClientRect();
    if (qr.width < 4 && qr.height < 4) return 0;
  }
  return o;
};

const Probe = () => {
  const [handle] = useState(() => delayRender('probe'));
  const ready = useAssetsReady();
  useEffect(() => {
    let finished = false;
    const scan = () => {
      const out = [];
      const items = [];
      const all = document.querySelectorAll('body *');
      for (const el of all) {
        const isSvgText = el.tagName === 'text';
        if (!isSvgText && !hasText(el)) continue;
        if (opacityOf(el) < 0.05) continue;
        const r = inkOf(el);
        if (r.w < 2 || r.h < 2) continue;
        const txt = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 42);
        if (r.l < -1 || r.t < -1 || r.r > W + 1 || r.b > H + 1) {
          out.push({k: 'out-of-frame', txt, r});
          continue;
        }
        let p = el.parentElement;
        let clipped = null;
        while (p && p !== document.body) {
          const cs = getComputedStyle(p);
          const isBlock = cs.display !== 'inline';
          const hidden = isBlock && (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible');
          if (hidden) {
            const pr = rectOf(p);
            const tol = 1.5;
            if (pr.w >= 4 && pr.h >= 4) {
              if (r.b > pr.b + tol || r.t < pr.t - tol || r.r > pr.r + tol || r.l < pr.l - tol) {
                clipped = {k: 'clipped', txt, r, box: pr, tag: p.tagName, cls: String(p.className)};
                break;
              }
            }
          }
          p = p.parentElement;
        }
        if (clipped) {
          out.push(clipped);
          continue;
        }
        if (r.l < SAFE_L - 1 || r.r > SAFE_R + 1) out.push({k: 'out-of-safe-x', txt, r});
        if (r.t < 800 && r.b > BODY_BOTTOM) out.push({k: 'body-into-caption', txt, r});
        items.push({el, txt, r});
      }
      // 文字互相重叠（只比叶子文字块；同一条 KaTeX 公式内部的重叠交给 KaTeX 排版，不计）
      const katexRoot = (el) => {
        for (let q = el; q && q !== document.body; q = q.parentElement) {
          if (q.classList && q.classList.contains('katex')) return q;
        }
        return null;
      };
      const roots = items.map((it) => katexRoot(it.el));
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          const a = items[i];
          const b = items[j];
          if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
          if (roots[i] && roots[i] === roots[j]) continue;
          const ox = Math.min(a.r.r, b.r.r) - Math.max(a.r.l, b.r.l);
          const oy = Math.min(a.r.b, b.r.b) - Math.max(a.r.t, b.r.t);
          if (ox <= 2 || oy <= 2) continue;
          const area = ox * oy;
          const small = Math.min(a.r.w * a.r.h, b.r.w * b.r.h);
          if (area > 260 && area / small > 0.3) {
            out.push({k: 'overlap', txt: `${a.txt} ⟷ ${b.txt}`, r: {l: Math.max(a.r.l, b.r.l), t: Math.max(a.r.t, b.r.t), r: Math.min(a.r.r, b.r.r), b: Math.min(a.r.b, b.r.b)}});
          }
        }
      }
      return out;
    };
    const run = () => {
      if (finished) return;
      finished = true;
      const out = scan();
      console.log('PROBE:' + JSON.stringify(out));
      continueRender(handle);
    };
    const t1 = setTimeout(run, ready ? 320 : 3200);
    return () => clearTimeout(t1);
  }, [handle, ready]);
  return null;
};

const ProbeFilm = (props) => (
  <AbsoluteFill style={{background: '#05070F'}}>
    <NsFilm {...props} />
    <Probe />
  </AbsoluteFill>
);

export const Root = () => (
  <Composition
    id="NsProbe"
    component={ProbeFilm}
    durationInFrames={nsTotal(ns)}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{chapters: ns, only: null}}
  />
);

registerRoot(Root);
