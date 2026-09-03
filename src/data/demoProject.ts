import { ProjectConfig, Ingredient } from '../types/project';
import { SceneItem } from '../types/scene';
import { CharacterItem } from '../types/character';
import { AssetItem } from '../types/asset';

export const DEMO_PROJECT_CONFIG: ProjectConfig = {
  id: 'psy-mortal-001',
  title: '凡人之道 · El Camino del Mortal Común',
  logline: 'Un discípulo sin talento despierta un aura cristalina prohibida en una secta implacable.',
  description: 'Guión de producción donghua de 2 minutos para contenido vertical viral.',
  fps: 30,
  width: 1080,
  height: 1920,
  durationSeconds: 120,
  aspectRatio: '9:16',
  mood: 'Epic, mysterious, cinematic',
  visualStyle: 'Donghua cinematográfico, auras cristalinas, grises piedra, negro absoluto',
  storyMode: 'linear',
  mode: 'creative'
};

export const DEMO_INGREDIENTS: Ingredient[] = [
  {
    id: 'ing_1',
    type: 'SUBJECT',
    name: 'Liang Feng (Mortal Común)',
    description: 'Young cultivation disciple with irregular crystal aura',
    prompt: 'Young cultivator, determined expression, deep blue tunic, crystal aura sparks'
  },
  {
    id: 'ing_2',
    type: 'SCENE',
    name: 'Salón de Instrucción / Secta',
    description: 'Cold interior cultivation hall with stone statues and floating dust',
    prompt: 'Futuristic inner cultivation hall, cold blue side lighting, floating stone dust'
  },
  {
    id: 'ing_3',
    type: 'STYLE',
    name: 'Donghua Cinematográfico 9:16',
    description: 'Deep blues, stone grays, absolute black with crystal aura',
    prompt: 'Cinematic donghua style, 8k resolution, volumetric lighting, vertical 9:16'
  }
];

export const DEMO_CHARACTERS: CharacterItem[] = [
  {
    characterId: 'char_liang',
    nombre: 'Liang Feng',
    descripcion: 'El protagonista considerado sin talento',
    apariencia: 'Joven de 18 años, cabello negro recogido, mirada inquebrantable',
    vestimenta: 'Túnica desgastada, pero bien puesta en tonos gris piedra',
    edadAproximada: '18',
    caracteristicasVisuales: 'Aura transparente amarillo pálido con pulso irregular',
    promptBase: 'Young cultivator protagonist, worn out yet well-fitted traditional stone-grey tunic, determined eyes',
    referencias: [],
    imagenesGeneradas: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1080&q=80']
  },
  {
    characterId: 'char_dao',
    nombre: 'Dao Zi Yu',
    descripcion: 'Instructor estricto y frío de la secta',
    apariencia: 'Hombre maduro, túnica impecable, ojos calculadores',
    vestimenta: 'Túnica formal de instructor color azul profundo',
    edadAproximada: '35',
    caracteristicasVisuales: 'Aura estable y fría',
    promptBase: 'Strict master instructor, deep blue robes, cold piercing gaze',
    referencias: [],
    imagenesGeneradas: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1080&q=80']
  }
];

export const DEMO_ASSETS: AssetItem[] = [
  {
    assetId: 'ast_env_1',
    name: 'Salón de Instrucción',
    tipo: 'ENVIRONMENT',
    prompt: 'Interior salón de instrucción, luz fría lateral, sombras largas',
    modelo: 'Flux Schnell',
    fecha: new Date().toISOString(),
    estado: 'READY',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1080&q=80'
  },
  {
    assetId: 'ast_char_1',
    name: 'Liang Feng Asset',
    tipo: 'CHARACTER',
    prompt: 'Liang Feng cultivation stance',
    modelo: 'Flux Dev',
    fecha: new Date().toISOString(),
    estado: 'READY',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1080&q=80'
  }
];

export const DEMO_SCENES: SceneItem[] = [
  {
    sceneId: 'scene_01',
    name: 'Sin Talento',
    start: 0,
    end: 25,
    duration: 25,
    environmentPrompt: 'Interior salón de instrucción. Luz fría lateral, sombras largas. Discípulos sentados en filas.',
    characterIds: ['char_liang', 'char_dao'],
    camera: 'Plano detalle a plano medio',
    motion: 'Pasos deliberados y pulso irregular de aura',
    lighting: 'Luz fría lateral',
    audio: 'Orquestal china con percusión dramática',
    transition: 'Corte seco',
    dialogue: 'Tres años. Técnica de primer mes. Sin comprensión fundamental el esfuerzo es ruido.'
  },
  {
    sceneId: 'scene_02',
    name: 'La Hostia',
    start: 25,
    end: 45,
    duration: 20,
    environmentPrompt: 'Pasillo exterior del sect. Tarde. Luz cálida naranja.',
    characterIds: ['char_liang'],
    camera: 'Plano medio dinámico',
    motion: 'Caminata y tropiezo cómico involuntario',
    lighting: 'Luz cálida de atardecer',
    audio: 'Silencio estratégico y erhu sutil',
    transition: 'Corte seco',
    dialogue: 'Si Shen Yue vuelve a mirarme así le voy a meter el dantian...'
  },
  {
    sceneId: 'scene_03',
    name: 'Tiempo Detenido',
    start: 45,
    end: 70,
    duration: 25,
    environmentPrompt: 'Jardín interior del sect. Atardecer. Luz dorada horizontal. Pétalos cayendo.',
    characterIds: ['char_liang'],
    camera: 'Alternancia de planos detalle en ojos',
    motion: 'Caída de pétalo en cámara lenta',
    lighting: 'Dorado horizontal',
    audio: 'Erhu solista',
    transition: 'Fundido lento'
  },
  {
    sceneId: 'scene_04',
    name: 'Lo que Nadie Esperaba',
    start: 70,
    end: 100,
    duration: 30,
    environmentPrompt: 'Patio de combate. Noche. Antorchas y tierra mojada.',
    characterIds: ['char_liang', 'char_dao'],
    camera: 'Cámara lenta en impacto y alejamiento superior',
    motion: 'Expansión de aura irregular y agrietamiento de tierra',
    lighting: 'Fuego de antorchas y relámpago azul',
    audio: 'Impacto sónico seguido de silencio súbito',
    transition: 'Corte a negro'
  },
  {
    sceneId: 'scene_05',
    name: 'Cierre — 凡人之道',
    start: 100,
    end: 120,
    duration: 20,
    environmentPrompt: 'Negro total. Aura transparente pulsando.',
    characterIds: [],
    camera: 'Estática con expansión de brillo',
    motion: 'Pulso de aura llenando pantalla',
    lighting: 'Brillo cristalino central',
    audio: 'Silencio total y último acorde',
    transition: 'Fade out',
    dialogue: 'El más débil. O eso creían.'
  }
];
