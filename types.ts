
export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  TEXT = 'TEXT'
}

export interface Post {
  id: string;
  type: MediaType;
  content: string; // URL for media, or text content
  caption?: string;
  createdAt: number;
}

export interface ThemeConfig {
  primaryColor: string;
  backgroundColor: string;
  cardColor: string;
  textColor: string;
  navTitle: string;
}

export interface SiteSettings {
  theme: ThemeConfig;
  showBio: boolean;
  bioText: string;
}

export interface AppState {
  posts: Post[];
  settings: SiteSettings;
  isAdmin: boolean;
  adminPasswordHash: string;
}
