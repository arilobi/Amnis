
import { useEffect, useState } from "react";
import {
  getReviews,
  saveReviews,
} from "../data/profileReviews";

export function useProfileReviews() {
  const [reviews, setReviews] = useState(getReviews);

  useEffect(() => {
    saveReviews(reviews);
  }, [reviews]);

  const addReview = (newReview) => {
    const review = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: new Date().toISOString(),
      ...newReview,
    };

    setReviews((current) => [review, ...current]);

    return review;
  };

  const updateReview = (reviewId, changes) => {
    setReviews((current) =>
      current.map((review) =>
        review.id === reviewId
          ? {
              ...review,
              ...changes,
              updatedAt: new Date().toISOString(),
            }
          : review
      )
    );
  };

  const deleteReview = (reviewId) => {
    setReviews((current) =>
      current.filter((review) => review.id !== reviewId)
    );
  };

  return {
    reviews,
    addReview,
    updateReview,
    deleteReview,
  };
}
