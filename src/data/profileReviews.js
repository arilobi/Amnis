// Mock data for user reviews
export const CURRENT_USER_ID = "current-user";

const STORAGE_KEY = "amnis-reviews";

export const initialReviews = [
  {
    id: "review-red-1",
    userId: CURRENT_USER_ID,
    username: "Red",
    movieId: 8,
    date: "2026-03-28T14:30:00.000Z",
    rating: 5,
    text: "The Batman is a visually stunning film with an excellent atmosphere. The cinematography and soundtrack make Gotham feel alive. I particularly enjoyed the detective elements and the performances.",
  },
  {
    id: "review-red-2",
    userId: CURRENT_USER_ID,
    username: "Red",
    movieId: 2,
    date: "2026-04-04T14:30:00.000Z",
    rating: 4,
    text: "A wonderful animated film with a heartfelt story, beautiful visuals and memorable characters.",
  },
  {
    id: "review-alex-1",
    userId: "user-2",
    username: "Alex",
    movieId: 8,
    date: "2026-04-04T14:30:00.000Z",
    rating: 4,
    text: "A dark and compelling take on the character. The atmosphere and detective story really stood out to me.",
  },
  {
    id: "review-jamie-1",
    userId: "user-3",
    username: "Jamie",
    movieId: 8,
    date: "2026-04-03T14:30:00.000Z",
    rating: 5,
    text: "The cinematography is excellent. I loved the tone and the performances throughout.",
  },
  {
    id: "review-morgan-1",
    userId: "user-4",
    username: "Morgan",
    movieId: 2,
    date: "2026-04-02T14:30:00.000Z",
    rating: 5,
    text: "Beautiful animation and a story that stays with you. A very enjoyable film.",
  },
];

export function getReviews() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored !== null) {
      const parsed = JSON.parse(stored);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Could not load reviews:", error);
  }

  return initialReviews;
}

export function saveReviews(reviews) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  } catch (error) {
    console.error("Could not save reviews:", error);
  }
}
