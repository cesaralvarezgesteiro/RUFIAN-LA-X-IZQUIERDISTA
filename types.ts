export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  isVerified: boolean; // In Rufian, verified means "Class Conscious" (Red Star)
}

export interface Post {
  id: string;
  author: User;
  content: string;
  timestamp: string;
  likes: number;
  reposts: number;
  replies: number;
  isAd?: boolean; // We might mock "Anti-Ads"
}

export interface Trend {
  category: string;
  title: string;
  postsCount: string;
}

export enum ViewState {
  HOME = 'HOME',
  EXPLORE = 'EXPLORE',
  NOTIFICATIONS = 'NOTIFICATIONS'
}