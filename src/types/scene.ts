export interface SceneItem {
  sceneId: string;
  name: string;
  start: number;
  end: number;
  duration: number;
  environmentPrompt: string;
  characterIds: string[];
  camera: string;
  motion: string;
  lighting: string;
  audio: string;
  transition: string;
  dialogue?: string;
  moodBoardUrl?: string;
}
