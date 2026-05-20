export interface ExtensionRecord {
  _id: string;
  prompt: string;
  name: string;
  status: 'READY' | 'FAILED' | 'BUILDING';
  zipPath: string;
  files: Record<string, string>;
  createdAt: string;
}

export interface GeneratorResponse {
  id: string;
  name: string;
  status: string;
}
