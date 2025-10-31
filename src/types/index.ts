export interface Feedback {
  feedbackId: string;
  college?: string;
  department?: string;
  year?: string;
  category: string;
  message: string;
  rating: number;
  timestamp: string;
  date?: string;
}

export interface College {
  _id?: string;
  id?: number;
  name: string;
  location?: string;
}

export interface User {
  email: string;
  token?: string;
}

export default {};
