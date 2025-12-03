export enum SystemState {
  BOOTING,
  RUNNING,
  SHUTDOWN
}

export interface ProjectFile {
  id: string;
  name: string;
  type: 'file';
  description: string;
  content: string;
  technologies: string[];
  date: string;
  status: 'DEPLOYED' | 'CLASSIFIED' | 'IN_PROGRESS';
}

export interface ProjectFolder {
  id: string;
  name: string;
  type: 'folder';
  children: (ProjectFile | ProjectFolder)[];
  isOpen?: boolean;
}

export type FileSystemItem = ProjectFile | ProjectFolder;

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success' | 'ai';
}

export interface SystemStats {
  cpuLoad: number;
  memoryUsage: number;
  networkTraffic: number;
  uptime: number;
}
