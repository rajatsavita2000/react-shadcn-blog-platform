export interface People {
  name: string;
  email: string;
  following: boolean;
  avatarUrl: string;
}

export interface Trend {
  title: string;
  author: string;
}

export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  time: string;
}
