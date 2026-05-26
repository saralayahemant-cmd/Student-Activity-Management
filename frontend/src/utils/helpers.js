export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getMoodEmoji = (mood) => {
  const moodMap = {
    awful: "😢",
    bad: "😞",
    neutral: "😐",
    good: "🙂",
    great: "😄",
  };
  return moodMap[mood] || "😐";
};

export const getCategoryColor = (category) => {
  const colorMap = {
    workshop: "bg-nature-warm-light text-nature-warm",
    seminar: "bg-purple-100 text-purple-700",
    hackathon: "bg-pink-100 text-pink-700",
    sports: "bg-nature-success/10 text-nature-primary",
    cultural: "bg-nature-warning/10 text-nature-warm",
    academic: "bg-blue-100 text-blue-700",
    other: "bg-nature-surface-alt text-nature-text-secondary",
  };
  return (
    colorMap[category] || "bg-nature-surface-alt text-nature-text-secondary"
  );
};

export const calculateLevel = (xp) => {
  return Math.floor(xp / 100) + 1;
};

export const getNextLevelXP = (xp) => {
  const level = calculateLevel(xp);
  return level * 100 - xp;
};
