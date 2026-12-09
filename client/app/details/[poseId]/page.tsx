"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Button from "../../components/Button";
import { useAccountContext } from "../../account/AccountContext";
import * as poseClient from "../../search/client";
import type { Pose } from "../../search/client";
import * as client from "../client";
import type { Review } from "../client";
import { formatDate } from "../../lib/format";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const HEADING = "font-display text-[28px] leading-[36px]";
const BODY =
  "font-body text-[17px] leading-[28px] text-light-on-surface-variant max-w-[65ch]";
const FIELD = "flex flex-col gap-[4px]";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const INPUT =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-[16px] py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";

// e.g. 4 → "★★★★☆"

function DetailsContent() {
  const { poseId } = useParams<{ poseId: string }>();
  const criteria = useSearchParams().get("criteria");
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const [pose, setPose] = useState<Pose | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [newReview, setNewReview] = useState("");
  const [error, setError] = useState("");

  // The pose comes from the remote API; its reviews come from our server
  useEffect(() => {
    poseClient
      .findPoseById(poseId)
      .then((foundPose) =>
        foundPose?.id ? setPose(foundPose) : setNotFound(true),
      )
      .catch(() => setNotFound(true));
    client
      .findReviewsForPose(poseId)
      .then((foundReviews) => setReviews(foundReviews));
  }, [poseId]);

  // Has the logged-in user saved this pose?
  useEffect(() => {
    if (currentUser) {
      client
        .findSavedPoses(currentUser._id)
        .then((saved) =>
          setIsSaved(saved.some((save) => String(save.poseId) === poseId)),
        );
    } else {
      setIsSaved(false);
    }
  }, [currentUser, poseId]);

  const toggleSave = async () => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    if (!pose) return;
    if (isSaved) {
      await client.unsavePose(currentUser._id, pose.id);
      setIsSaved(false);
    } else {
      await client.savePose(currentUser._id, pose);
      setIsSaved(true);
    }
  };

  const submitReview = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!pose) return;
    setError("");
    try {
      const createdReview = await client.createReview(pose, newReview);
      setReviews([createdReview, ...reviews]);
      setNewReview("");
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Could not post your review. Please try again.",
      );
    }
  };

  const removeReview = async (review: Review) => {
    await client.deleteReview(review._id);
    setReviews(reviews.filter((item) => item._id !== review._id));
  };

  const backHref = criteria
    ? `/search?criteria=${encodeURIComponent(criteria)}`
    : "/search";
  const backLabel = criteria
    ? `Back to results for “${criteria}”`
    : "Search Poses";

  if (notFound) {
    return (
      <main className="flex-1 max-w-[1152px] mx-auto px-[32px] py-[64px] flex flex-col items-start gap-[16px]">
        <h1 className="font-display text-[36px] leading-[44px]">
          Pose not found
        </h1>
        <Button href="/search" variant="outline">
          Search Poses
        </Button>
      </main>
    );
  }

  if (!pose) {
    return (
      <main className="flex-1 max-w-[1152px] mx-auto px-[32px] py-[64px]">
        <p className={BODY}>
          Loading pose… This can take up to a minute the first time while the
          pose library wakes up.
        </p>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>Pose Library</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            {pose.english_name}
          </h1>
          <p className="font-body text-[17px] leading-[28px] italic text-on-surface-charcoal/90">
            {pose.sanskrit_name}
          </p>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/75">
            {pose.translation_name}
          </p>
        </div>
      </section>

      {/* Pose info from the remote API */}
      <section className="bg-light-surface">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-start">
          <div className="md:col-span-5 bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px]">
            <Image
              src={pose.url_png}
              alt={pose.english_name}
              width={500}
              height={500}
              className="w-full aspect-square object-contain"
              priority
            />
          </div>

          <div className="md:col-span-7 flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[8px]">
              <h2 className={HEADING}>How to do it</h2>
              <p className={BODY}>{pose.pose_description}</p>
            </div>
            <div className="flex flex-col gap-[8px]">
              <h2 className={HEADING}>Benefits</h2>
              <p className={BODY}>{pose.pose_benefits}</p>
            </div>
            <div className="flex flex-wrap gap-[8px]">
              <Button
                variant={isSaved ? "primary" : "charcoal"}
                onClick={toggleSave}
              >
                {isSaved ? "Saved ✓" : "Save Pose"}
              </Button>
              <Button href={backHref} variant="outline">
                {backLabel}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews from our database */}
      <section className="flex-1 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-start">
          {/* Review list */}
          <div className="lg:col-span-7 flex flex-col gap-[16px]">
            <h2 className={HEADING}>Reviews ({reviews.length})</h2>
            {reviews.length === 0 && (
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                No reviews yet. Be the first to share how this pose feels.
              </p>
            )}
            {reviews.map((review) => (
              <article
                key={review._id}
                className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[24px] flex flex-col gap-[8px]"
              >
                <div className="flex items-start justify-between gap-[16px]">
                  {review.author ? (
                    <Link
                      href={`/profile/${review.author._id}`}
                      className="font-body text-[15px] leading-[24px] font-semibold text-light-primary hover:underline"
                    >
                      {review.author.firstName} {review.author.lastName}
                    </Link>
                  ) : (
                    <span className="font-body text-[15px] leading-[24px] font-semibold">
                      Former member
                    </span>
                  )}
                  <span className="font-body text-[13px] leading-[24px] text-light-on-surface-variant whitespace-nowrap">
                    {formatDate(review.createdAt)}
                  </span>
                </div>
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  {review.text}
                </p>
                {currentUser && review.author?._id === currentUser._id && (
                  <button
                    type="button"
                    onClick={() => removeReview(review)}
                    className="self-start font-body text-[13px] leading-[20px] font-semibold text-light-error hover:underline"
                  >
                    Delete my review
                  </button>
                )}
              </article>
            ))}
          </div>

          {/* Write a review */}
          <div className="lg:col-span-5 bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[16px]">
            <h2 className={HEADING}>Write a Review</h2>
            {currentUser ? (
              <form
                onSubmit={submitReview}
                className="flex flex-col gap-[16px]"
              >
                <div className={FIELD}>
                  <label htmlFor="reviewText" className={LABEL}>
                    Your Review
                  </label>
                  <textarea
                    id="reviewText"
                    rows={4}
                    required
                    placeholder="How did this pose feel? Any tips for others?"
                    value={newReview}
                    onChange={(event) => setNewReview(event.target.value)}
                    className={INPUT}
                  />
                </div>
                {error && (
                  <p
                    role="alert"
                    className="font-body text-[15px] leading-[24px] text-light-error"
                  >
                    {error}
                  </p>
                )}
                <div>
                  <Button
                    type="submit"
                    variant="charcoal"
                    disabled={!newReview.trim()}
                  >
                    Post Review
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                  Log in to save this pose and share your review.
                </p>
                <Button href="/login" variant="charcoal">
                  Log In
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function DetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="max-w-[1152px] mx-auto px-[32px] py-[64px]">Loading…</p>
      }
    >
      <DetailsContent />
    </Suspense>
  );
}
