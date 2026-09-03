export type AssetType = 'CHARACTER' | 'ENVIRONMENT' | 'STYLE' | 'IMAGE' | 'AUDIO' | 'VIDEO';
export type AssetStatus = 'QUEUED' | 'GENERATING' | 'READY' | 'FAILED';

export interface AssetItem {
  assetId: string;
  name: string;
  tipo: AssetType;
  prompt: string;
  modelo: string;
  fecha: string;
  estado: AssetStatus;
  url: string;
  metadata?: Record<string, any>;
}
