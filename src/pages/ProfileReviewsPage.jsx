
import { Link } from "react-router";
import { useProfileReviews } from "../hooks/useProfileReviews";
import ProfileReviewList from "../components/profile/ProfileReviewList";

function ProfileReviewsPage() {
  const { reviews, updateReview, deleteReview } = useProfileReviews();

  return (
    <main className="min-h-screen w-full bg-[#100713] px-5 pb-28 pt-32 text-white sm:px-8 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1600px]">
        <Link
          to="/profile"
          className="mb-8 inline-block text-sm text-white/55 transition-colors hover:text-white"
        >
          ← Back to profile
        </Link>

        <div className="mb-8">
          <h1 className="font-dm-sans text-3xl font-semibold">
            Reviews
          </h1>

          <p className="mt-2 text-sm text-white/50">
            All the reviews you've shared.
          </p>
        </div>

        <ProfileReviewList
          reviews={reviews}
          onUpdate={updateReview}
          onDelete={deleteReview}
        />
      </div>
    </main>
  );
}

export default ProfileReviewsPage;
