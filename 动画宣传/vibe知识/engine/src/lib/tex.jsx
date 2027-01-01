import React, {useEffect, useMemo, useState} from 'react';
import katex from 'katex';
import {delayRender, continueRender, staticFile} from 'remotion';

// 资源就绪信号：KaTeX 样式表与字体全部到位后，公式才允许量测排版
let assetsReady = false;
const subs = new Set();
const markReady = () => {
  assetsReady = true;
  subs.forEach((f) => f());
};
export const useAssetsReady = () => {
  const [r, setR] = useState(assetsReady);
  useEffect(() => {
    if (assetsReady) {
      setR(true);
      return;
    }
    const f = () => setR(true);
    subs.add(f);
    return () => subs.delete(f);
  }, []);
  return r;
};

// KaTeX 渲染：☯ 走系统符号字体，其余交给 KaTeX
const TAIJI = '<span class="taiji">☯</span>';

export const Tex = ({children, display = false, size, color, style}) => {
  const html = useMemo(() => {
    const src = String(children ?? '').replace(/☯/g, '\\text{☯}');
    let out = '';
    try {
      out = katex.renderToString(src, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: true,
      });
    } catch (e) {
      out = `<span style="color:#E0563F">${src}</span>`;
    }
    return out.split('☯').join(TAIJI);
  }, [children, display]);
  return (
    <span
      className="tex"
      style={{fontSize: size, color, ...style}}
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
};

// 资源守卫：样式表与字体全部就绪后才允许出帧，避免公式闪退
const FAMS = [
  'KaTeX_Main',
  'KaTeX_Math',
  'KaTeX_Size1',
  'KaTeX_Size2',
  'KaTeX_AMS',
  'KaTeX_Caligraphic',
  'KaTeX_Fraktur',
  'KaTeX_SansSerif',
  'KaTeX_Script',
  'KaTeX_Typewriter',
];

export const Assets = () => {
  const [handle] = useState(() => delayRender('vibe-assets'));
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        markReady();
        continueRender(handle);
      }
    };
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = staticFile('katex/katex.min.css');
    link.onload = () => {
      Promise.all(FAMS.map((f) => document.fonts.load(`16px ${f}`)))
        .then(() => document.fonts.ready)
        .then(finish)
        .catch(finish);
    };
    link.onerror = finish;
    document.head.appendChild(link);
    const timer = setTimeout(finish, 8000);
    return () => clearTimeout(timer);
  }, [handle]);
  return null;
};
