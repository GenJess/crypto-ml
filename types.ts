export enum NodeType {
  LICIT = 'LICIT',
  ILLICIT = 'ILLICIT',
  UNKNOWN = 'UNKNOWN'
}

export interface GraphNode {
  id: number;
  x: number;
  y: number;
  type: NodeType;
  connections: number[];
  riskScore: number; // 0 to 1
}

export interface TrainingMetric {
  epoch: number;
  loss: number;
  accuracy: number;
}

export interface CodeFile {
  name: string;
  language: string;
  content: string;
  description: string;
}