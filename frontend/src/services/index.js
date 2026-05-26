import api from "./api";

export const authService = {
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

export const eventService = {
  getAllEvents: async (params) => {
    const response = await api.get("/events", { params });
    return response.data;
  },

  getEventById: async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },

  createEvent: async (eventData) => {
    const response = await api.post("/events", eventData);
    return response.data;
  },

  registerForEvent: async (eventId) => {
    const response = await api.post(`/events/${eventId}/register`);
    return response.data;
  },

  cancelRegistration: async (eventId) => {
    const response = await api.post(`/events/${eventId}/cancel-registration`);
    return response.data;
  },
};

export const leaderboardService = {
  getLeaderboard: async (period) => {
    const response = await api.get("/leaderboard", { params: { period } });
    return response.data;
  },

  getUserBadges: async (userId) => {
    const response = await api.get(`/leaderboard/badges/${userId}`);
    return response.data;
  },

  getMyBadges: async () => {
    const response = await api.get("/leaderboard/badges/me");
    return response.data;
  },
};

export const teamService = {
  getAllTeams: async (params) => {
    const response = await api.get("/teams", { params });
    return response.data;
  },

  getTeamById: async (id) => {
    const response = await api.get(`/teams/${id}`);
    return response.data;
  },

  createTeam: async (teamData) => {
    const response = await api.post("/teams", teamData);
    return response.data;
  },

  joinTeam: async (teamId) => {
    const response = await api.post(`/teams/${teamId}/join`);
    return response.data;
  },

  approveJoinRequest: async (teamId, requestId) => {
    const response = await api.post(
      `/teams/${teamId}/approve-request/${requestId}`,
    );
    return response.data;
  },

  addAnnouncement: async (teamId, content) => {
    const response = await api.post(`/teams/${teamId}/announcements`, {
      content,
    });
    return response.data;
  },
};

export const bookingService = {
  getAllResources: async (type) => {
    const response = await api.get("/bookings/resources", { params: { type } });
    return response.data;
  },

  getResourceById: async (id) => {
    const response = await api.get(`/bookings/resources/${id}`);
    return response.data;
  },

  createBooking: async (bookingData) => {
    const response = await api.post("/bookings/bookings", bookingData);
    return response.data;
  },

  getMyBookings: async () => {
    const response = await api.get("/bookings/bookings/me");
    return response.data;
  },

  cancelBooking: async (bookingId) => {
    const response = await api.post(`/bookings/bookings/${bookingId}/cancel`);
    return response.data;
  },
};

export const moodService = {
  checkIn: async (moodData) => {
    const response = await api.post("/mood", moodData);
    return response.data;
  },

  getMyMoods: async () => {
    const response = await api.get("/mood/me");
    return response.data;
  },

  getMoodTimeline: async (days) => {
    const response = await api.get("/mood/timeline", { params: { days } });
    return response.data;
  },
};

export const feedService = {
  getFeed: async (params) => {
    const response = await api.get("/feed", { params });
    return response.data;
  },

  likeFeedEvent: async (eventId) => {
    const response = await api.post(`/feed/${eventId}/like`);
    return response.data;
  },

  getSuggestedStudents: async () => {
    const response = await api.get("/feed/suggested-students");
    return response.data;
  },
};

export const certificateService = {
  getMyCertificates: async () => {
    const response = await api.get("/certificates/me");
    return response.data;
  },

  getCertificateById: async (id) => {
    const response = await api.get(`/certificates/${id}`);
    return response.data;
  },
};

export const studentService = {
  getPublicProfile: async (userId) => {
    const response = await api.get(`/students/${userId}/public-profile`);
    return response.data;
  },
};

export const adminService = {
  getAllRegistrations: async (params) => {
    const response = await api.get("/admin/registrations", { params });
    return response.data;
  },

  getRegistrationStats: async () => {
    const response = await api.get("/admin/registrations/stats");
    return response.data;
  },

  getAllBookings: async (params) => {
    const response = await api.get("/admin/bookings", { params });
    return response.data;
  },

  getBookingStats: async () => {
    const response = await api.get("/admin/bookings/stats");
    return response.data;
  },

  updateBookingStatus: async (bookingId, status) => {
    const response = await api.patch(`/admin/bookings/${bookingId}/status`, {
      status,
    });
    return response.data;
  },

  getUserRequestsSummary: async () => {
    const response = await api.get("/admin/requests-summary");
    return response.data;
  },

  getAllUsers: async (params) => {
    const response = await api.get("/admin/users", { params });
    return response.data;
  },

  updateUserRole: async (userId, role) => {
    const response = await api.patch(`/admin/users/${userId}/role`, { role });
    return response.data;
  },
};
