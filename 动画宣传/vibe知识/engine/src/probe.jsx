// 排版探针入口：仅用于核验，不参与成片渲染
import React, {useEffect, useState} from 'react';
import {Composition, AbsoluteFill, continueRender, delayRender, registerRoot} from 'remotion';
import {W, H, FPS} from './theme';
import {Film, filmTotal} from './film/Film';
import {chapters} from './content/script';
import {useAssetsReady} from './lib/tex';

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

if (typeof window !== 'undefined') window.__VIBE_DEBUG = true;

const Probe = () => {
  const [handle] = useState(() => delayRender('probe'));
  const ready = useAssetsReady();
  useEffect(() => {
    let finished = false;
    const scan = () => {
      const out = [];
      const all = document.querySelectorAll('body *');
      for (const el of all) {
        if (!hasText(el)) continue;
        // 隐藏层（KaTeX 的 .katex-mathml 等 1×1 裁切盒）内的文字不参与核验
        let hiddenLayer = false;
        for (let q = el; q && q !== document.body; q = q.parentElement) {
          const qr = q.getBoundingClientRect();
          if (qr.width < 4 && qr.height < 4) {
            hiddenLayer = true;
            break;
          }
          if (getComputedStyle(q).visibility === 'hidden' || getComputedStyle(q).display === 'none') {
            hiddenLayer = true;
            break;
          }
        }
        if (hiddenLayer) continue;
        const txt = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 42);
        // 用 Range 取文字墨迹范围（能捕捉嵌套 span 的溢出）
        let r;
        try {
          const rg = document.createRange();
          rg.selectNodeContents(el);
          const rects = Array.from(rg.getClientRects());
          if (rects.length) {
            const l = Math.min(...rects.map((x) => x.left));
            const t = Math.min(...rects.map((x) => x.top));
            const rr = Math.max(...rects.map((x) => x.right));
            const b = Math.max(...rects.map((x) => x.bottom));
            r = {l, t, r: rr, b, w: rr - l, h: b - t};
          }
        } catch (e) {
          r = null;
        }
        if (!r) r = rectOf(el);
        if (r.w < 2 || r.h < 2) continue;
        // 1) 越出画面
        if (r.l < -1 || r.t < -1 || r.r > W + 1 || r.b > H + 1) {
          out.push({k: 'out-of-frame', txt, r});
          continue;
        }
        // 2) 被祖先裁切（截断）：只认块级且有实际尺寸的裁切盒
        let p = el.parentElement;
        let clipped = null;
        while (p && p !== document.body) {
          const cs = getComputedStyle(p);
          const isBlock = cs.display !== 'inline';
          const hidden =
            isBlock &&
            (cs.overflow !== 'visible' || cs.overflowX !== 'visible' || cs.overflowY !== 'visible');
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
        if (clipped) out.push(clipped);
      }
      return out;
    };
    // 公式自适应缩放要等 KaTeX 样式与字体就绪才落定，故等资源信号后再扫描
    const run = () => {
      if (finished) return;
      finished = true;
      const out = scan();
      console.log('PROBE:' + JSON.stringify(out));
      continueRender(handle);
    };
    const t1 = setTimeout(run, ready ? 320 : 3200);
    return () => {
      clearTimeout(t1);
    };
  }, [handle, ready]);
  return null;
};

const ProbeFilm = (props) => (
  <AbsoluteFill style={{background: '#060912'}}>
    <Film {...props} />
    <Probe />
  </AbsoluteFill>
);

export const Root = () => (
  <Composition
    id="VibeProbe"
    component={ProbeFilm}
    durationInFrames={filmTotal(chapters)}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{chapters, only: null}}
  />
);

registerRoot(Root);
