"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Button from "../../components/Button";
import * as usersClient from "../../account/client";
import type { User } from "../../account/client";
import { useAccountContext } from "../../account/AccountContext";
import Link from "next/link";
import * as classesClient from "../../classes/client";
import type { ClassSession } from "../../classes/client";
import * as detailsClient from "../../details/client";
import type { Review, SavedPose } from "../../details/client";
import { formatDate, formatDay, formatTime } from "@/app/lib/format";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const BODY =
  "font-body text-[17px] leading-[28px] text-light-on-surface-variant max-w-[65ch]";
const CARD =
  "bg-light-surface rounded-[12px] border border-light-outline-variant p-[24px] flex flex-col gap-[12px]";
const CARD_TITLE = "font-display text-[24px] leading-[32px]";
const SMALL =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function PublicProfilePage() {
  const { profileId } = useParams<{ profileId: string }>();
  const { currentUser } = useAccountContext();
  const [user, setUser] = useState<User | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [classes, setClasses] = useState<ClassSession[]>([]);
  const [savedPoses, setSavedPoses] = useState<SavedPose[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const router = useRouter();

  // Students don't need their own public page; send them to their editable profile
  useEffect(() => {
    if (
      currentUser &&
      currentUser._id === profileId &&
      currentUser.role === "STUDENT"
    ) {
      router.replace("/profile");
    }
  }, [currentUser, profileId, router]);

  // Load the profile (again when someone logs in or out, since teachers get more info)
  useEffect(() => {
    usersClient
      .findUserById(profileId)
      .then((foundUser) => setUser(foundUser))
      .catch(() => setNotFound(true));
  }, [profileId, currentUser?._id]);

  // Load what this profile shows: classes for teachers; saved poses and reviews for students (logged-in viewers only)
  useEffect(() => {
    if (!user) return;
    if (user.role === "TEACHER") {
      classesClient
        .findSessions({ teacher: user._id, from: new Date().toISOString() })
        .then((sessions) =>
          setClasses(
            sessions
              .filter((session) => session.status === "SCHEDULED")
              .slice(0, 5),
          ),
        );
    } else if (currentUser) {
      detailsClient
        .findSavedPoses(user._id)
        .then((saved) => setSavedPoses(saved));
      detailsClient
        .findReviewsByUser(user._id)
        .then((userReviews) => setReviews(userReviews));
    }
  }, [user, currentUser?._id]);

  if (notFound) {
    return (
      <main className="max-w-[1152px] mx-auto px-[32px] py-[64px] flex flex-col items-start gap-[16px]">
        <h1 className="font-display text-[36px] leading-[44px]">
          Profile not found
        </h1>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="max-w-[1152px] mx-auto px-[32px] py-[64px]">
        <p className={BODY}>Loading…</p>
      </main>
    );
  }

  const isTeacher = user.role === "TEACHER";

  // teacher profile: photo, bio, and upcoming classes
  if (isTeacher) {
    return (
      <main className="flex-1 flex flex-col">
        <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
          <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
            <span className={`${EYEBROW} text-brand-lime`}>
              {user.title || "Teacher"}
            </span>
            <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
              {user.firstName} {user.lastName}
            </h1>
          </div>
        </section>

        <section className="flex-1 bg-light-surface">
          <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[48px] items-start">
            {user.image && (
              <div className="md:col-span-4 md:sticky md:top-[104px] rounded-[12px] overflow-hidden border border-light-outline-variant">
                <Image
                  src={user.image}
                  alt={`${user.firstName} ${user.lastName}`}
                  width={600}
                  height={600}
                  className="w-full aspect-square object-cover object-top"
                />
              </div>
            )}

            <div
              className={`${user.image ? "md:col-span-8" : "md:col-span-12"} flex flex-col gap-[40px]`}
            >
              {/* About */}
              <div className="flex flex-col gap-[16px]">
                <span className={`${EYEBROW} text-light-primary`}>
                  About {user.firstName}
                </span>
                {(user.bio?.length ?? 0) > 0 ? (
                  user.bio!.map((paragraph, index) => (
                    <p key={index} className={BODY}>
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p className={BODY}>Bio coming soon.</p>
                )}
              </div>

              {/* Upcoming classes */}
              <div className="flex flex-col gap-[12px]">
                <div className="flex items-baseline justify-between gap-[16px]">
                  <span className={`${EYEBROW} text-light-primary`}>
                    Upcoming Classes
                  </span>
                </div>
                {classes.length === 0 ? (
                  <p className={SMALL}>No upcoming classes right now.</p>
                ) : (
                  <div className="rounded-[12px] border border-light-outline-variant divide-y divide-light-outline-variant">
                    {classes.map((session) => (
                      <div
                        key={session._id}
                        className="px-[20px] py-[12px] grid grid-cols-[104px_1fr] items-center gap-[16px]"
                      >
                        <div className="flex flex-col font-body text-[13px] leading-[20px] tabular-nums">
                          <span>{formatDay(session.startsAt)}</span>
                          <span className="text-light-on-surface-variant">
                            {formatTime(session.startsAt)}
                          </span>
                        </div>
                        <span className="font-body text-[15px] leading-[24px] font-semibold">
                          {session.title}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              {/* <div className="flex flex-wrap gap-[8px] pt-[24px] border-t border-light-outline-variant">
                <Button href="/about/our-team" variant="outline">Meet Our Team</Button>
                {isMe && <Button href="/profile" variant="charcoal">Edit My Profile</Button>}
              </div> */}
            </div>
          </div>
        </section>
      </main>
    );
  }

  // student profile: photo, saved poses, reviews, and contact info (if viewer is a teacher)
  const viewerIsTeacher = currentUser?.role === "TEACHER";

  return (
    <main className="flex-1 flex flex-col">
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>Student</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            {user.firstName} {user.lastName}
          </h1>
          {user.createdAt && (
            <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
              Member since {formatDate(user.createdAt)}
            </p>
          )}
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[32px] sm:px-[32px] sm:py-[48px]">
          {!currentUser ? (
            // Not logged in: name only
            <div className={`${CARD} max-w-[480px]`}>
              <h2 className={CARD_TITLE}>Members only</h2>
              <p className={SMALL}>
                Log in to see {user.firstName}&rsquo;s saved poses and reviews.
              </p>
              <div>
                <Button href="/login" variant="charcoal">
                  Log In
                </Button>
              </div>
            </div>
          ) : (
            <div
              className={`grid grid-cols-1 gap-[32px] items-start ${viewerIsTeacher ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}
            >
              {/* Teachers only: contact and waiver */}
              {viewerIsTeacher && (
                <div className={CARD}>
                  <h2 className={CARD_TITLE}>Contact &amp; Waiver</h2>
                  <dl className="flex flex-col gap-[12px]">
                    <div>
                      <dt
                        className={`${EYEBROW} text-light-on-surface-variant`}
                      >
                        Email
                      </dt>
                      <dd className="font-body text-[15px] leading-[24px]">
                        {user.email ? (
                          <a
                            href={`mailto:${user.email}`}
                            className="text-light-primary hover:underline"
                          >
                            {user.email}
                          </a>
                        ) : (
                          "Not provided"
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className={`${EYEBROW} text-light-on-surface-variant`}
                      >
                        Phone
                      </dt>
                      <dd className="font-body text-[15px] leading-[24px]">
                        {user.phone ? (
                          <a
                            href={`tel:${user.phone}`}
                            className="text-light-primary hover:underline"
                          >
                            {user.phone}
                          </a>
                        ) : (
                          "Not provided"
                        )}
                      </dd>
                    </div>
                    <div>
                      <dt
                        className={`${EYEBROW} text-light-on-surface-variant`}
                      >
                        Liability Waiver
                      </dt>
                      <dd className="font-body text-[15px] leading-[24px]">
                        {user.waiverSignedAt
                          ? `Signed ${formatDate(user.waiverSignedAt)}`
                          : "Not signed yet"}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Saved poses */}
              <div className={CARD}>
                <h2 className={CARD_TITLE}>Saved Poses</h2>
                {savedPoses.length === 0 ? (
                  <p className={SMALL}>No saved poses yet.</p>
                ) : (
                  <div className="grid grid-cols-3 gap-[12px]">
                    {savedPoses.map((save) => (
                      <Link
                        key={save._id}
                        href={`/details/${save.poseId}`}
                        className="group flex flex-col items-center gap-[4px] text-center"
                      >
                        <div className="w-full aspect-square rounded-[8px] border border-light-outline-variant bg-light-surface p-[8px]">
                          <Image
                            src={save.poseImage}
                            alt={save.poseName}
                            width={120}
                            height={120}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="font-body text-[13px] leading-[18px] group-hover:text-light-primary group-hover:underline">
                          {save.poseName}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Reviews */}
              <div className={CARD}>
                <h2 className={CARD_TITLE}>Reviews</h2>
                {reviews.length === 0 ? (
                  <p className={SMALL}>No reviews yet.</p>
                ) : (
                  <div className="divide-y divide-light-outline-variant">
                    {reviews.map((review) => (
                      <div
                        key={review._id}
                        className="py-[12px] flex flex-col gap-[4px]"
                      >
                        <div className="flex items-baseline justify-between gap-[12px]">
                          <Link
                            href={`/details/${review.poseId}`}
                            className="font-body text-[15px] leading-[24px] font-semibold text-light-primary hover:underline"
                          >
                            {review.poseName}
                          </Link>
                          <span className="font-body text-[13px] leading-[20px] text-light-on-surface-variant tabular-nums whitespace-nowrap">
                            {formatDate(review.createdAt)}
                          </span>
                        </div>
                        <p className={`${SMALL} line-clamp-2`}>{review.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
