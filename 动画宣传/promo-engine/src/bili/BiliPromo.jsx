import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import {C, CHAPTERS, chapterAtFrame, FPS, TOTAL_FRAMES} from './theme';
import {PaperBackdrop, Header, SceneFade} from './components';
import {HookScene} from './scenes/Hook';
import {NodeStringScene} from './scenes/NodeString';
import {NonCommuteScene} from './scenes/NonCommute';
import {ReadoutScene} from './scenes/Readout';
import {LedgerScene} from './scenes/Ledger';
import {SimplexScene} from './scenes/Simplex';
import {DiffDynamicsScene} from './scenes/DiffDynamicsScene';
import {ATGScene} from './scenes/ATGScene';
import {CausalRouteScene} from './scenes/CausalRouteScene';
import {PrimitiveScene} from './scenes/PrimitiveScene';
import {MatterScene} from './scenes/MatterScene';
import {MatterLaterScene} from './scenes/MatterLaterScene';
import {SuperconductivityScene} from './scenes/SuperconductivityScene';
import {FormalScene} from './scenes/FormalScene';
import {EndingScene} from './scenes/Ending';

const SCENES = {
  hook: HookScene,
  node: NodeStringScene,
  noncommute: NonCommuteScene,
  readout: ReadoutScene,
  ledger: LedgerScene,
  simplex: SimplexScene,
  diff: DiffDynamicsScene,
  atg: ATGScene,
  causal: CausalRouteScene,
  after1: PrimitiveScene,
  after2: MatterScene,
  after3: MatterLaterScene,
  sc: SuperconductivityScene,
  formal: FormalScene,
  ending: EndingScene,
};

// B 站主片：无人声旁白，大字 / 图形 / 公式驱动；亮色纸面编辑感
export const BiliPromo = () => {
  const frame = useCurrentFrame();
  const chapter = chapterAtFrame(frame);
  const localFrame = frame - chapter.startFrame;
  const sceneFrame = Math.min(Math.max(localFrame, 0), chapter.endFrame - chapter.startFrame - 1);
  const Scene = SCENES[chapter.id];

  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: 'hidden'}}>
      <PaperBackdrop frame={frame} />
      <SceneFade key={chapter.id} frame={localFrame} duration={chapter.endFrame - chapter.startFrame}>
        <Scene frame={sceneFrame} duration={chapter.endFrame - chapter.startFrame} />
      </SceneFade>
      <Header chapter={chapter} />
      <Audio src={staticFile('bili-music.wav')} />
    </AbsoluteFill>
  );
};

export const BILI_META = {
  id: 'BiliPromo',
  component: BiliPromo,
  durationInFrames: TOTAL_FRAMES,
  fps: FPS,
  width: 1920,
  height: 1080,
};

export const BILI_CHAPTERS = CHAPTERS;
