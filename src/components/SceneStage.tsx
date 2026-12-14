import React from 'react';
import {
  ElizaScene,
  TuringTestScene,
  UniversalMachineScene,
  ShannonInfoScene,
  PerceptronScene,
  XorWallScene,
} from './scenes/FoundationScenes';
import {
  LamportClocksScene,
  BackpropGradientScene,
  PageRankScene,
  AlexNetScene,
  AttentionTransformerScene,
  Gpt3FinaleScene,
} from './scenes/ModernAIScenes';
import type { SceneVisualType } from '../data/lectureData';

interface SceneStageProps {
  sceneId: SceneVisualType;
  visualCue: number;
  isPlaying: boolean;
}

export const SceneStage: React.FC<SceneStageProps> = ({
  sceneId,
  visualCue,
  isPlaying,
}) => {
  switch (sceneId) {
    case 'eliza':
      return <ElizaScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'turing-test':
      return <TuringTestScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'universal-machine':
      return <UniversalMachineScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'shannon-info':
      return <ShannonInfoScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'perceptron':
      return <PerceptronScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'xor-wall':
      return <XorWallScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'lamport-clocks':
      return <LamportClocksScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'backprop-gradient':
      return <BackpropGradientScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'pagerank':
      return <PageRankScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'alexnet':
      return <AlexNetScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'attention-transformer':
      return <AttentionTransformerScene visualCue={visualCue} isPlaying={isPlaying} />;
    case 'gpt3-llm-finale':
      return <Gpt3FinaleScene visualCue={visualCue} isPlaying={isPlaying} />;
    default:
      return null;
  }
};
