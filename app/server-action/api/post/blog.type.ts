export interface Blog {
  id: string;
  title: string;
  tag: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  views: number;
  userId?: number;
}
