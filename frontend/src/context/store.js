import { create } from "zustand";
import { authService } from "../services";

export const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isLoading: false,
  error: null,

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.register(userData);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false,
      });
      return response;
    } catch (error) {
      set({
        error: error.response?.data?.message || "Registration failed",
        isLoading: false,
      });
      throw error;
    }
  },

  login: async (credentials) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authService.login(credentials);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      set({
        user: response.data.user,
        token: response.data.token,
        isLoading: false,
      });
      return response;
    } catch (error) {
      set({
        error: error.response?.data?.message || "Login failed",
        isLoading: false,
      });
      throw error;
    }
  },

  logout: () => {
    authService.logout();
    set({ user: null, token: null });
  },

  setUser: (user) => set({ user }),
  setError: (error) => set({ error }),
}));

export const useEventStore = create((set) => ({
  events: [],
  currentEvent: null,
  isLoading: false,
  pagination: { page: 1, limit: 10, total: 0 },

  setEvents: (events) => set({ events }),
  setCurrentEvent: (event) => set({ currentEvent: event }),
  setLoading: (isLoading) => set({ isLoading }),
  setPagination: (pagination) => set({ pagination }),
}));

export const useLeaderboardStore = create((set) => ({
  leaderboard: [],
  userRank: 0,
  userXP: 0,
  badges: [],
  period: "all-time",

  setLeaderboard: (data) =>
    set({
      leaderboard: data.leaderboard,
      userRank: data.userRank,
      userXP: data.userXP,
    }),
  setBadges: (badges) => set({ badges }),
  setPeriod: (period) => set({ period }),
}));

export const useTeamStore = create((set) => ({
  teams: [],
  currentTeam: null,
  isLoading: false,

  setTeams: (teams) => set({ teams }),
  setCurrentTeam: (team) => set({ currentTeam: team }),
  setLoading: (isLoading) => set({ isLoading }),
}));

export const useMoodStore = create((set) => ({
  moods: [],
  timeline: {},
  lastMood: null,

  setMoods: (moods) => set({ moods }),
  setTimeline: (timeline) => set({ timeline }),
  setLastMood: (mood) => set({ lastMood: mood }),
}));

export const useBookingStore = create((set) => ({
  resources: [],
  myBookings: [],
  currentResource: null,

  setResources: (resources) => set({ resources }),
  setMyBookings: (bookings) => set({ myBookings: bookings }),
  setCurrentResource: (resource) => set({ currentResource: resource }),
}));

export const useFeedStore = create((set) => ({
  feed: [],
  page: 1,
  total: 0,
  isLoading: false,

  setFeed: (feed) => set({ feed }),
  addFeedEvents: (events) =>
    set((state) => ({ feed: [...state.feed, ...events] })),
  setPage: (page) => set({ page }),
  setTotal: (total) => set({ total }),
  setLoading: (isLoading) => set({ isLoading }),
}));
