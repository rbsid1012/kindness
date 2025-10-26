// app/api/base44Client.js
export const base44 = {
  auth: {
    me: async () => {
      const res = await fetch("/api/authMe");
      return res.json();
    },
  },
  challenges: {
    list: async () => {
      const res = await fetch("/api/challenges");
      return res.json();
    },
  },
  rewards: {
    list: async () => {
      const res = await fetch("/api/rewards");
      return res.json();
    },
  },
  donations: {
    list: async () => {
      const res = await fetch("/api/donations");
      return res.json();
    },
  },
};
