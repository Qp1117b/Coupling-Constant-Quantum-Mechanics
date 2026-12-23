import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import * as B from '../kit/blocks';
import * as G from '../kit/figures';

const MAP = {
  title: B.TitleBeat,
  statement: B.StatementBeat,
  points: B.PointsBeat,
  formula: B.FormulaBeat,
  chain: B.ChainBeat,
  table: B.TableBeat,
  gap: B.GapBeat,
  compare: B.CompareBeat,
  quote: B.QuoteBeat,
  bridge: B.BridgeBeat,
  ladder: G.LadderBeat,
  simplex: G.SimplexBeat,
  nodestring: G.NodeStringBeat,
  spectrum: G.SpectrumBeat,
  phase: G.PhaseBeat,
  kernel: G.KernelBeat,
  gauge: G.GaugeBeat,
  ledger: G.LedgerBeat,
  causet: G.CausalSetBeat,
};

export const Beat = ({b, d, accent}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const Cmp = MAP[b.t] || B.StatementBeat;
  return <Cmp b={b} f={f} d={d} fps={fps} accent={accent} />;
};
