// 《节点弦》宣传片 · 场景注册表（键为脚本里的镜头 id）
import * as S1 from '../scenes1';
import * as S2 from '../scenes2';
import * as S3 from '../scenes3';
import * as S4 from '../scenes4';

export const SCENES = {
  // 序 + 本体
  hook: S1.Hook,
  hook2: S1.Hook2,
  def: S1.Def,
  edges: S1.Edges,
  conj: S1.Conj,
  spectra: S1.Spectra,
  proper: S1.Proper,
  survive: S1.Survive,
  state: S1.State,
  // 三原子操作
  event: S2.Event,
  tendency: S2.Tendency,
  produce: S2.Produce,
  prolif: S2.Prolif,
  connect: S2.Connect,
  update: S2.Update,
  kernel: S2.Kernel,
  // 账目与乘积传递
  ledger: S3.Ledger,
  decomp: S3.Decomp,
  tensor: S3.Tensor,
  r2: S3.R2,
  holonomy: S3.Holonomy,
  monotone: S3.Monotone,
  // 差异动力学
  profit: S4.Profit,
  chain: S4.Chain,
  expand: S4.Expand,
  average: S4.Average,
  crisis: S4.Crisis,
  phase: S4.Phase,
  // 收束
  gaps: S4.Gaps,
  close: S4.Close,
};
