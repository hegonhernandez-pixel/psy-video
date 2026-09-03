export interface ProjectConfig {
  id: string;
  title: string;
  logline: string;
  description: string;
  fps: number;
  width: number;
  height: number;
  durationSeconds: number;
  aspectRatio: string;
  mood: string;
  visualStyle: string;
  storyMode: 'linear' | 'loop';
  mode: 'creative' | 'precise';
}

export interface Ingredient {
  id: string;
  type: 'SUBJECT' | 'SCENE' | 'STYLE' | 'OBJECT' | 'LIGHTING' | 'CAMERA' | 'MOTION' | 'AUDIO';
  name: string;
  description: string;
  prompt: string;
  referenceImage?: string;
  metadata?: Record<string, any>;
}

export interface ProductionJSON {
  project: {
    id: string;
    title: string;
    fps: number;
    width: number;
    height: number;
    durationSeconds: number;
  };
  style: {
    visual: string;
    aspectRatio: string;
    mood?: string;
  };
  pipeline: {
    planner: string;
    consolidator: string;
    scenes: string;
    characters: string;
    renderer: string;
    packaging: string;
  };
  characters: any[];
  assets: any[];
  scenes: any[];
}
