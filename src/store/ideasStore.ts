import { create } from 'zustand';

interface Idea {
  id: string;
  title: string;
  description: string;
  category?: string;
  tags: string[];
  upvotes: number;
  user: {
    id: string;
    name?: string;
    avatar?: string;
  };
  createdAt: string;
}

interface IdeasState {
  ideas: Idea[];
  loading: boolean;
  error: string | null;
  fetchIdeas: (page?: number, limit?: number) => Promise<void>;
  upvote: (id: string) => Promise<void>;
}

export const useIdeasStore = create<IdeasState>((set, get) => ({
  ideas: [],
  loading: false,
  error: null,
  fetchIdeas: async (page = 1, limit = 10) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(`/api/ideas?page=${page}&limit=${limit}`);
      const data = await response.json();
      set({ ideas: data.data, loading: false });
    } catch (error) {
      set({ error: 'Failed to fetch ideas', loading: false });
    }
  },
  upvote: async (id: string) => {
    try {
      const response = await fetch(`/api/ideas/${id}/upvote`, {
        method: 'POST',
      });
      const idea = await response.json();
      set((state) => ({
        ideas: state.ideas.map((i) => (i.id === id ? idea : i)),
      }));
    } catch (error) {
      console.error('Failed to upvote');
    }
  },
}));
