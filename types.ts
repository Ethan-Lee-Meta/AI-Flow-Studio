
export enum ViewState {
  QUICK_LAB = 'QUICK_LAB',
  PROJECTS = 'PROJECTS',
  PROJECT_WORKSPACE = 'PROJECT_WORKSPACE', // New View
  LIBRARY = 'LIBRARY',
  TRASH = 'TRASH',
}

export enum ProjectType {
  NOVEL_TWEET = 'NOVEL_TWEET',
  MOVIE_SHORT = 'MOVIE_SHORT',
  COMMERCIAL = 'COMMERCIAL',
}

export type ProjectStatus = 'DRAFT' | 'RENDERING' | 'DONE';

export interface Character {
  id: string;
  name: string;
  description: string;
  avatarUrl: string;
  seed: number;
}

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  thumbnail: string;
  createdAt: Date;
  lastModified: Date;
  status: ProjectStatus;
  duration: string;
  shots: Shot[];
  characters: Character[];
}

export interface LibraryAsset {
  id: string;
  name: string;
  type: 'video' | 'audio' | 'image';
  size: string;
}

// Global Library Types
export interface EnrichedAsset {
  id: string;
  originalAsset: StoryboardAsset;
  type: 'image' | 'video'; // Derived
  project: {
    id: string;
    name: string;
    type: ProjectType;
  };
  shot: {
    id: string;
    sequenceNumber: number;
  };
  context: {
    sourceText?: string;
    character?: string;
  };
  fileSize: string; // Mocked
  createdAt: Date;
}

// Storyboard Types
export type AssetStatus = 'SELECTED' | 'CANDIDATE' | 'TRASH';
export type ShotStatus = 'IDLE' | 'QUEUED' | 'GENERATING' | 'DONE';

export interface StoryboardAsset {
  id: string;
  imageUrl: string;
  prompt: string;
  seed: number;
  status: AssetStatus;
}

// Audio & Motion Types
export interface AudioState {
  id: string;
  url: string; // placeholder url
  status: 'GENERATING' | 'DONE';
  voice: string;
  duration: number;
}

export type MotionType = 'PAN_LEFT' | 'PAN_RIGHT' | 'ZOOM_IN' | 'ZOOM_OUT' | 'STATIC';

export interface MotionSettings {
  type: MotionType;
  intensity: number; // 1-10
}

export interface Shot {
  id: string;
  sequenceNumber: number;
  description: string;
  sourceText?: string; // The original novel text
  status: ShotStatus;
  assets: StoryboardAsset[];
  selectedAssetId: string;
  characterId: string | null;
  
  // Phase 8 New Fields
  audio?: AudioState;
  motion?: MotionSettings;
  dialogue?: string;
}

// Script Engine Types
export interface ScriptSegment {
  id: string;
  originalText: string;
  visualPrompt: string;
  duration: number;
  status: 'PENDING_IMPORT';
}

// Quick Lab Specific Types
export type Role = 'user' | 'assistant';

export interface MessageMetadata {
  model: string;
  seed: number;
  duration: string;
  dimensions?: string;
}

export interface Message {
  id: string;
  role: Role;
  content: string; // The raw text displayed to the user
  optimizedPrompt?: string; // The actual prompt sent to the engine
  imageResult?: string; // URL of generated asset
  metadata?: MessageMetadata;
  timestamp: Date;
}

// System Configuration Types
export interface SystemConfig {
  models: {
    story: string;
    image: string;
    video: string;
  };
  apiStatus: {
    openai: boolean;
    anthropic: boolean;
    replicate: boolean;
    runway: boolean;
    elevenlabs: boolean;
  };
}
