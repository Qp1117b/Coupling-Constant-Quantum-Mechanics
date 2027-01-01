import React, {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {flushSync} from 'react-dom';
import {delayRender, continueRender} from 'remotion';
import {C, F, T, STATUS, SAFE} from '../theme';
import {prog, rise, pop, wipe} from '../lib/anim';
import {Tex, useAssetsReady} from '../lib/tex';
import {EASE} from '../theme';

// —— 通用小件 ——
export const Chip = ({k, size = 22}) => {
  const s = STATUS[k] || {c: C.dim, bg: 'rgba(163,175,196,0.12)'};
  return (
    <span
      style={{
        fontFamily: F.sans,
        fontSize: size,
        color: s.c,
        background: s.bg,
        border: `1px solid ${s.c}55`,
        borderRadius: 4,
        padding: '3px 12px',
        letterSpacing: 1,
        whiteSpace: 'nowrap',
      }}
    >
      {k}
    </span>
  );
};

export const Src = ({children, f = 0, at = 0}) => {
  const p = prog(f, at, 16);
  return (
    <div
      style={{
        fontFamily: F.sans,
        fontSize: T.tiny,
        color: C.faint,
        letterSpacing: 0.5,
        marginTop: 18,
        ...rise(p, 10),
      }}
    >
      {<Sym s={children} />}
    </div>
  );
};

// 行内符号排版：_x / _{…} 走下标，^x / ^{…} 走上标（覆盖 τ、连、odd 等 KaTeX 不便的写法）
const SYM_RE =
  /([_^])(?:\{([^{}]*)\}|([A-Za-z0-9\u0370-\u03FF\u4e00-\u9fa5]+(?:,[A-Za-z0-9\u0370-\u03FF\u4e00-\u9fa5]+)?))/g;

export const symNodes = (s) => {
  if (typeof s !== 'string') return [s]; // 已是节点，原样透传
  const str = s;
  const out = [];
  let last = 0;
  let k = 0;
  let m;
  SYM_RE.lastIndex = 0;
  while ((m = SYM_RE.exec(str)) !== null) {
    if (m.index > last) out.push(str.slice(last, m.index));
    const body = m[2] !== undefined ? m[2] : m[3];
    const isSub = m[1] === '_';
    out.push(
      isSub ? (
        <sub key={'s' + k++} style={{fontSize: '0.66em', lineHeight: 0, verticalAlign: '-0.2em'}}>
          {body}
        </sub>
      ) : (
        <sup key={'p' + k++} style={{fontSize: '0.66em', lineHeight: 0, verticalAlign: '0.45em'}}>
          {body}
        </sup>
      )
    );
    last = m.index + m[0].length;
  }
  if (last < str.length) out.push(str.slice(last));
  return out;
};

export const Sym = ({s}) => <>{symNodes(s)}</>;

// 极简行内强调：**文字** 走强调色
export const Rich = ({text, accent = C.gold, size, weight = 700, family = F.serif}) => {
  const parts = String(text).split('**');
  return (
    <span style={{fontSize: size, fontFamily: family, fontWeight: weight}}>
      {parts.map((s, i) =>
        i % 2 === 1 ? (
          <span key={i} style={{color: accent}}>
            {symNodes(s)}
          </span>
        ) : (
          <React.Fragment key={i}>{symNodes(s)}</React.Fragment>
        )
      )}
    </span>
  );
};

const Box = ({children, style}) => (
  <div
    style={{
      position: 'absolute',
      left: SAFE.x,
      top: 150,
      bottom: 140,
      width: SAFE.w,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      ...style,
    }}
  >
    {children}
  </div>
);

// —— 1. 章节标题 ——
export const TitleBeat = ({b, f, d, accent}) => {
  const p1 = prog(f, 4, 22);
  const p2 = prog(f, 16, 26);
  const p3 = prog(f, 30, 26);
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  return (
    <AbsoluteCenter opacity={out}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 26, ...rise(p1, 30)}}>
        <div
          style={{
            fontFamily: F.label,
            fontSize: 34,
            color: accent,
            letterSpacing: 6,
          }}
        >
          {<Sym s={b.no} />}
        </div>
        <div style={{width: 120, height: 2, background: `${accent}88`, ...wipe(p1)}} />
        <div style={{fontFamily: F.sans, fontSize: T.small, color: C.dim, letterSpacing: 3}}>
          {<Sym s={b.part} />}
        </div>
      </div>
      <div
        style={{
          fontFamily: F.serif,
          fontSize: b.size || T.hero,
          color: C.ink,
          lineHeight: 1.24,
          marginTop: 26,
          letterSpacing: 2,
          ...rise(p2, 34),
        }}
      >
        {<Sym s={b.title} />}
      </div>
      {b.sub ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.h3,
            color: C.dim,
            marginTop: 26,
            maxWidth: 1400,
            lineHeight: 1.5,
            ...rise(p3, 24),
          }}
        >
          {<Sym s={b.sub} />}
        </div>
      ) : null}
      {b.tags ? (
        <div style={{display: 'flex', gap: 12, marginTop: 34, ...rise(p3, 18)}}>
          {b.tags.map((t, i) => (
            <Chip key={i} k={t} />
          ))}
        </div>
      ) : null}
    </AbsoluteCenter>
  );
};

const AbsoluteCenter = ({children, opacity = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: SAFE.x,
      right: SAFE.x,
      top: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      opacity,
    }}
  >
    {children}
  </div>
);

// —— 2. 断言 ——
export const StatementBeat = ({b, f, d, accent}) => {
  const p1 = prog(f, 4, 20);
  const p2 = prog(f, 14, 28);
  const p3 = prog(f, 34, 24);
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  return (
    <Box style={{opacity: out}}>
      {b.kicker ? (
        <div
          style={{
            fontFamily: F.label,
            fontSize: T.small,
            color: accent,
            letterSpacing: 5,
            ...rise(p1, 14),
          }}
        >
          {<Sym s={b.kicker} />}
        </div>
      ) : null}
      <div
        style={{
          marginTop: 22,
          lineHeight: 1.46,
          color: C.ink,
          maxWidth: b.maxWidth || 1560,
          ...rise(p2, 30),
        }}
      >
        <Rich text={b.text} accent={accent} size={b.size || T.h1} />
      </div>
      {b.note ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.body,
            color: C.dim,
            marginTop: 30,
            maxWidth: 1480,
            lineHeight: 1.6,
            ...rise(p3, 22),
          }}
        >
          {<Sym s={b.note} />}
        </div>
      ) : null}
      <div style={{display: 'flex', gap: 12, marginTop: 30, alignItems: 'center', ...rise(p3, 16)}}>
        {(b.tags || []).map((t, i) => (
          <Chip key={i} k={t} />
        ))}
        {b.src ? (
          <span style={{fontFamily: F.sans, fontSize: T.tiny, color: C.faint}}>{<Sym s={b.src} />}</span>
        ) : null}
      </div>
    </Box>
  );
};

// —— 3. 要点卡 ——
export const PointsBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const cols = b.cols || 1;
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div
          style={{
            fontFamily: F.serif,
            fontSize: T.h2,
            color: C.ink,
            marginBottom: 30,
            ...rise(prog(f, 4, 20), 20),
          }}
        >
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gap: 22,
        }}
      >
        {b.items.map((it, i) => {
          const p = prog(f, 14 + i * 9, 22);
          return (
            <div
              key={i}
              style={{
                background: C.panel,
                border: `1px solid ${C.line}`,
                borderLeft: `3px solid ${it.color || accent}`,
                borderRadius: 6,
                padding: '22px 26px',
                ...rise(p, 26),
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10}}>
                <span
                  style={{
                    fontFamily: F.label,
                    fontSize: T.small,
                    color: it.color || accent,
                    letterSpacing: 2,
                  }}
                >
                  {<Sym s={it.n || String(i + 1).padStart(2, '0')} />}
                </span>
                <span style={{fontFamily: F.serif, fontSize: T.h3, color: C.ink}}>{<Sym s={it.h} />}</span>
                {it.tag ? <Chip k={it.tag} size={19} /> : null}
              </div>
              <div
                style={{
                  fontFamily: F.sans,
                  fontSize: T.small,
                  color: C.dim,
                  lineHeight: 1.62,
                }}
              >
                {<Sym s={it.p} />}
              </div>
            </div>
          );
        })}
      </div>
      {b.src ? <Src f={f} at={14 + b.items.length * 9}>{b.src}</Src> : null}
    </Box>
  );
};

// —— 4. 公式 ——
export const FormulaBeat = ({b, f, d, accent}) => {
  const p1 = prog(f, 4, 20);
  const p2 = prog(f, 14, 26);
  const p3 = prog(f, 34, 22);
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  // 公式自适应：等 KaTeX 样式与字体就绪后量出墨迹宽度，超出面板净宽则等比缩小（不裁切）
  const fitRef = useRef(null);
  const [fit, setFit] = useState(1);
  const ready = useAssetsReady();
  const [handle] = useState(() => delayRender('formula-fit'));
  const mounted = useRef(true);
  useEffect(
    () => () => {
      mounted.current = false;
    },
    []
  );
  useLayoutEffect(() => {
    let done = false;
    const settle = () => {
      if (done) return;
      done = true;
      const el = fitRef.current;
      let s = 1;
      if (el) {
        const prev = el.style.transform;
        el.style.transform = 'none';
        // 只量可见的 KaTeX 排版层（.katex-mathml 是 1×1 的隐藏层，不能计入）
        const target = el.querySelector('.katex-html') || el;
        const rg = document.createRange();
        rg.selectNodeContents(target);
        const rects = Array.from(rg.getClientRects());
        const w = rects.length
          ? Math.max(...rects.map((x) => x.right)) - Math.min(...rects.map((x) => x.left))
          : 0;
        el.style.transform = prev;
        const avail = SAFE.w - 130;
        if (w > avail) s = Math.max(0.42, avail / w);
        if (typeof window !== 'undefined' && window.__VIBE_DEBUG) {
          console.log('FIT:' + JSON.stringify({w, avail, s, ready}));
        }
      }
      flushSync(() => setFit(s));
      continueRender(handle);
    };
    const t = setTimeout(settle, ready ? 0 : 2500); // 资源信号未到则 2.5 s 兜底
    return () => {
      clearTimeout(t);
      // 只有真正卸载时才放行；依赖变化导致的重跑不能提前放行
      if (!done && !mounted.current) {
        done = true;
        continueRender(handle);
      }
    };
  }, [ready, handle]);
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div
          style={{
            fontFamily: F.serif,
            fontSize: T.h2,
            color: C.ink,
            ...rise(p1, 18),
          }}
        >
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div
        style={{
          marginTop: b.title ? 34 : 0,
          background: C.panel,
          border: `1px solid ${C.line}`,
          borderRadius: 8,
          padding: '38px 44px',
          display: 'flex',
          justifyContent: 'center',
          overflow: 'hidden',
          flexShrink: 0,
          ...pop(p2, 0.96),
        }}
      >
        <div
          ref={fitRef}
          style={{
            transform: `scale(${fit})`,
            transformOrigin: 'center center',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          <Tex display size={b.size || 54} color={C.ink}>
            {b.tex}
          </Tex>
        </div>
      </div>
      {b.note ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.body,
            color: C.dim,
            marginTop: 28,
            lineHeight: 1.6,
            maxWidth: 1500,
            ...rise(p3, 18),
          }}
        >
          {<Sym s={b.note} />}
        </div>
      ) : null}
      <div style={{display: 'flex', gap: 12, marginTop: 24, alignItems: 'center', ...rise(p3, 14)}}>
        {(b.tags || []).map((t, i) => (
          <Chip key={i} k={t} />
        ))}
        {b.src ? (
          <span style={{fontFamily: F.sans, fontSize: T.tiny, color: C.faint}}>{<Sym s={b.src} />}</span>
        ) : null}
      </div>
    </Box>
  );
};

// —— 5. 中介链 ——
export const ChainBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const n = b.nodes.length;
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div
          style={{
            fontFamily: F.serif,
            fontSize: T.h2,
            color: C.ink,
            marginBottom: 44,
            ...rise(prog(f, 4, 20), 18),
          }}
        >
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div style={{display: 'flex', alignItems: 'stretch', gap: 0, marginTop: b.title ? 0 : 30}}>
        {b.nodes.map((nd, i) => {
          const p = prog(f, 12 + i * 12, 22);
          const pa = prog(f, 22 + i * 12, 20);
          const link = b.links ? b.links[i] : null;
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  flex: 1,
                  background: C.panel,
                  border: `1px solid ${nd.color || accent}55`,
                  borderRadius: 8,
                  padding: '24px 20px',
                  textAlign: 'center',
                  ...pop(p, 0.94),
                }}
              >
                <div style={{fontFamily: F.serif, fontSize: T.h3, color: C.ink}}>{<Sym s={nd.label} />}</div>
                {nd.sub ? (
                  <div
                    style={{
                      fontFamily: F.sans,
                      fontSize: 21,
                      color: C.dim,
                      marginTop: 10,
                      lineHeight: 1.45,
                    }}
                  >
                    {<Sym s={nd.sub} />}
                  </div>
                ) : null}
                {nd.tag ? (
                  <div style={{marginTop: 12}}>
                    <Chip k={nd.tag} size={18} />
                  </div>
                ) : null}
              </div>
              {i < n - 1 ? (
                <div
                  style={{
                    width: 150,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    ...fade2(pa),
                  }}
                >
                  <div
                    style={{
                      fontFamily: F.sans,
                      fontSize: 20,
                      color: accent,
                      marginBottom: 8,
                      textAlign: 'center',
                      lineHeight: 1.3,
                    }}
                  >
                    {<Sym s={link || ''} />}
                  </div>
                  <svg width={120} height={16}>
                    <line x1={0} y1={8} x2={96} y2={8} stroke={accent} strokeWidth={2} />
                    <polygon points="96,3 112,8 96,13" fill={accent} />
                  </svg>
                </div>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
      {b.note ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.small,
            color: C.dim,
            marginTop: 34,
            lineHeight: 1.6,
            maxWidth: 1500,
            ...rise(prog(f, 12 + n * 12, 22), 16),
          }}
        >
          {<Sym s={b.note} />}
        </div>
      ) : null}
      {b.src ? <Src f={f} at={12 + n * 12}>{b.src}</Src> : null}
    </Box>
  );
};

const fade2 = (p) => ({opacity: p});

// —— 6. 表格 ——
export const TableBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const head = b.head;
  const dense = b.rows.length >= 6;
  const pad = dense ? '9px 18px' : '15px 20px';
  const headPad = dense ? '11px 18px' : '16px 20px';
  const fs0 = dense ? T.small : T.body;
  const fs1 = dense ? T.tiny : T.small;
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div
          style={{
            fontFamily: F.serif,
            fontSize: T.h2,
            color: C.ink,
            marginBottom: 28,
            ...rise(prog(f, 4, 20), 18),
          }}
        >
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div
        style={{
          border: `1px solid ${C.line}`,
          borderRadius: 8,
          overflow: 'hidden',
          background: C.panel,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: b.cols,
            background: 'rgba(255,255,255,0.05)',
            borderBottom: `1px solid ${C.line}`,
          }}
        >
          {head.map((h, i) => (
            <div
              key={i}
              style={{
                padding: headPad,
                fontFamily: F.label,
                fontSize: T.tiny,
                letterSpacing: 2,
                color: accent,
              }}
            >
              {<Sym s={h} />}
            </div>
          ))}
        </div>
        {b.rows.map((r, ri) => {
          const p = prog(f, 14 + ri * 7, 18);
          return (
            <div
              key={ri}
              style={{
                display: 'grid',
                gridTemplateColumns: b.cols,
                borderBottom: ri === b.rows.length - 1 ? 'none' : `1px solid ${C.line}`,
                ...rise(p, 14),
              }}
            >
              {r.map((c, ci) => (
                <div
                  key={ci}
                  style={{
                    padding: pad,
                    fontFamily: ci === 0 ? F.serif : F.sans,
                    fontSize: ci === 0 ? fs0 : fs1,
                    color: ci === 0 ? C.ink : C.dim,
                    lineHeight: dense ? 1.35 : 1.45,
                  }}
                >
                  {typeof c === 'string' && STATUS[c] ? <Chip k={c} size={19} /> : <Sym s={c} />}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {b.src ? <Src f={f} at={14 + b.rows.length * 7}>{b.src}</Src> : null}
    </Box>
  );
};

// —— 7. 缺口登记 ——
export const GapBeat = ({b, f, d}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  return (
    <Box style={{opacity: out}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          marginBottom: 30,
          ...rise(prog(f, 4, 20), 18),
        }}
      >
        <div style={{fontFamily: F.serif, fontSize: T.h2, color: C.ink}}>{b.title || '未闭合与缺口'}</div>
        <Chip k="未闭合" />
      </div>
      <div style={{display: 'grid', gridTemplateColumns: b.cols || '1fr 1fr', gap: 20}}>
        {b.items.map((it, i) => {
          const p = prog(f, 14 + i * 8, 20);
          return (
            <div
              key={i}
              style={{
                border: `1px dashed ${C.verm}66`,
                background: 'rgba(224,86,63,0.06)',
                borderRadius: 8,
                padding: '20px 24px',
                ...rise(p, 20),
              }}
            >
              <div style={{display: 'flex', gap: 14, alignItems: 'baseline'}}>
                <span style={{fontFamily: F.label, fontSize: T.small, color: C.verm, letterSpacing: 2}}>
                  {<Sym s={it.id} />}
                </span>
                <span style={{fontFamily: F.serif, fontSize: T.h3, color: C.ink}}>{<Sym s={it.h} />}</span>
              </div>
              <div
                style={{
                  fontFamily: F.sans,
                  fontSize: T.small,
                  color: C.dim,
                  marginTop: 10,
                  lineHeight: 1.55,
                }}
              >
                {<Sym s={it.p} />}
              </div>
            </div>
          );
        })}
      </div>
      {b.src ? <Src f={f} at={14 + b.items.length * 8}>{b.src}</Src> : null}
    </Box>
  );
};

// —— 8. 对照 ——
export const CompareBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  return (
    <Box style={{opacity: out}}>
      {b.title ? (
        <div
          style={{
            fontFamily: F.serif,
            fontSize: T.h2,
            color: C.ink,
            marginBottom: 30,
            ...rise(prog(f, 4, 20), 18),
          }}
        >
          {<Sym s={b.title} />}
        </div>
      ) : null}
      <div style={{display: 'grid', gridTemplateColumns: `repeat(${b.cols.length}, 1fr)`, gap: 24}}>
        {b.cols.map((c, i) => {
          const p = prog(f, 14 + i * 12, 22);
          return (
            <div
              key={i}
              style={{
                background: C.panel,
                border: `1px solid ${c.color || accent}44`,
                borderTop: `3px solid ${c.color || accent}`,
                borderRadius: 8,
                padding: '26px 28px',
                ...rise(p, 24),
              }}
            >
              <div style={{fontFamily: F.serif, fontSize: T.h3, color: C.ink, marginBottom: 16}}>
                {<Sym s={c.h} />}
              </div>
              {c.items.map((t, j) => (
                <div
                  key={j}
                  style={{
                    fontFamily: F.sans,
                    fontSize: T.small,
                    color: C.dim,
                    lineHeight: 1.6,
                    marginBottom: 10,
                    paddingLeft: 16,
                    borderLeft: `2px solid ${c.color || accent}44`,
                  }}
                >
                  {<Sym s={t} />}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {b.src ? <Src f={f} at={14 + b.cols.length * 12}>{b.src}</Src> : null}
    </Box>
  );
};

// —— 9. 外部对照 ——
export const QuoteBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const p = prog(f, 6, 24);
  return (
    <AbsoluteCenter opacity={out}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, ...rise(p, 16)}}>
        <Chip k="外部对照" />
        <span style={{fontFamily: F.label, fontSize: T.small, color: C.gray, letterSpacing: 3}}>
          {b.kicker || 'EXTERNAL'}
        </span>
      </div>
      <div
        style={{
          fontFamily: F.serif,
          fontSize: T.h2,
          color: C.ink,
          lineHeight: 1.5,
          marginTop: 26,
          maxWidth: 1500,
          ...rise(prog(f, 16, 26), 24),
        }}
      >
        {<Sym s={b.text} />}
      </div>
      <div
        style={{
          fontFamily: F.sans,
          fontSize: T.small,
          color: C.faint,
          marginTop: 26,
          ...rise(prog(f, 30, 22), 16),
        }}
      >
        {<Sym s={b.src} />}
      </div>
      {b.note ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.small,
            color: C.dim,
            marginTop: 18,
            maxWidth: 1400,
            lineHeight: 1.55,
            ...rise(prog(f, 40, 22), 14),
          }}
        >
          {<Sym s={b.note} />}
        </div>
      ) : null}
    </AbsoluteCenter>
  );
};

// —— 10. 过渡 ——
export const BridgeBeat = ({b, f, d, accent}) => {
  const out = 1 - prog(f, d - 12, 12, EASE.soft);
  const p = prog(f, 6, 26);
  return (
    <AbsoluteCenter opacity={out}>
      <div style={{width: 160, height: 2, background: accent, marginBottom: 34, ...wipe(p)}} />
      <div
        style={{
          fontFamily: F.serif,
          fontSize: b.size || T.h1,
          color: C.ink,
          lineHeight: 1.45,
          maxWidth: 1500,
          textAlign: 'center',
          ...rise(p, 26),
        }}
      >
        <Rich text={b.text} accent={accent} />
      </div>
      {b.sub ? (
        <div
          style={{
            fontFamily: F.sans,
            fontSize: T.body,
            color: C.dim,
            marginTop: 26,
            textAlign: 'center',
            maxWidth: 1300,
            lineHeight: 1.55,
            ...rise(prog(f, 22, 22), 16),
          }}
        >
          {<Sym s={b.sub} />}
        </div>
      ) : null}
    </AbsoluteCenter>
  );
};
