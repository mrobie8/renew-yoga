"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/Button";
import * as usersClient from "../account/client";
import type { User } from "../account/client";
import { useAccountContext } from "../account/AccountContext";
import { formatDate } from "../lib/format";
import Link from "next/link";
import * as classesClient from "../classes/client";
import type { ClassSession } from "../classes/client";
import * as detailsClient from "../details/client";
import type { Review, SavedPose } from "../details/client";
import { FiArrowRight } from "react-icons/fi";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const CARD =
  "bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[16px]";
const CARD_TITLE = "font-display text-[28px] leading-[36px]";
const FIELD = "flex flex-col gap-[4px]";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const INPUT =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-[16px] py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30 disabled:bg-light-surface-container-low disabled:text-light-on-surface-variant";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function ProfilePage() {
  const { currentUser, setCurrentUser, loading } = useAccountContext();
  const router = useRouter();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    title: "",
    bio: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [upcoming, setUpcoming] = useState<ClassSession[]>([]);
  const [savedPoses, setSavedPoses] = useState<SavedPose[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  // login-only page: once we know nobody is logged in, send them to the login page
  useEffect(() => {
    if (!loading && !currentUser) {
      router.push("/login");
    }
  }, [loading, currentUser, router]);

  // fill the form with the current user's info
  useEffect(() => {
    if (currentUser) {
      setForm({
        firstName: currentUser.firstName ?? "",
        lastName: currentUser.lastName ?? "",
        email: currentUser.email ?? "",
        phone: currentUser.phone ?? "",
        title: currentUser.title ?? "",
        bio: (currentUser.bio ?? []).join("\n\n"),
      });
    }
  }, [currentUser]);

  // Load this user's classes, saved poses and reviews
  useEffect(() => {
    if (!currentUser) return;
    const now = new Date();
    if (currentUser.role === "TEACHER") {
      classesClient
        .findSessions({ teacher: currentUser._id, from: now.toISOString() })
        .then((sessions) => setUpcoming(sessions.slice(0, 5)));
    } else {
      classesClient.findMyBookings(currentUser._id).then((bookings) =>
        setUpcoming(
          bookings
            .map((booking) => booking.session)
            .filter((session) => new Date(session.startsAt) >= now)
            .sort(
              (a, b) =>
                new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
            )
            .slice(0, 5),
        ),
      );
    }
    detailsClient
      .findSavedPoses(currentUser._id)
      .then((saved) => setSavedPoses(saved));
    detailsClient
      .findReviewsByUser(currentUser._id)
      .then((myReviews) => setReviews(myReviews));
  }, [currentUser?._id]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentUser) return;
    setMessage("");
    setError("");

    const updates: Partial<User> & { _id: string } = {
      _id: currentUser._id,
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
    };
    if (currentUser.role === "TEACHER") {
      updates.title = form.title;
      updates.bio = form.bio
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
    }

    try {
      const updatedUser = await usersClient.updateUser(updates);
      setCurrentUser(updatedUser);
      setMessage("Your profile has been saved.");
    } catch {
      setError("Could not save your profile. Please try again.");
    }
  };

  if (loading || !currentUser) {
    return (
      <main className="max-w-[1152px] mx-auto px-[32px] py-[64px]">
        <p className={BODY}>Loading…</p>
      </main>
    );
  }

  const isTeacher = currentUser.role === "TEACHER";

  return (
    <main>
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>My Profile</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            {currentUser.firstName} {currentUser.lastName}
          </h1>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
            {isTeacher ? "Teacher" : "Student"}
          </p>
          {isTeacher && (
            <Link
              href={`/profile/${currentUser._id}`}
              className="mt-[8px] inline-flex items-center gap-[4px] font-body text-[14px] leading-[20px] font-semibold text-brand-lime hover:underline"
            >
              View public profile
              <FiArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>

      <section className="bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-start">
          {/* Edit form */}
          <form onSubmit={save} className={`${CARD} lg:col-span-7`}>
            <h2 className={CARD_TITLE}>Personal Information</h2>

            <div className={FIELD}>
              <label htmlFor="username" className={LABEL}>
                Username
              </label>
              <input
                id="username"
                type="text"
                value={currentUser.username}
                disabled
                className={INPUT}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
              <div className={FIELD}>
                <label htmlFor="firstName" className={LABEL}>
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  placeholder="First name"
                  value={form.firstName}
                  onChange={(event) =>
                    setForm({ ...form, firstName: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
              <div className={FIELD}>
                <label htmlFor="lastName" className={LABEL}>
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={(event) =>
                    setForm({ ...form, lastName: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
            </div>

            <div className={FIELD}>
              <label htmlFor="email" className={LABEL}>
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                className={INPUT}
              />
            </div>

            <div className={FIELD}>
              <label htmlFor="phone" className={LABEL}>
                Phone
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="(978) 555-0123"
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
                className={INPUT}
              />
            </div>

            {isTeacher && (
              <>
                <div className={FIELD}>
                  <label htmlFor="title" className={LABEL}>
                    Title
                  </label>
                  <input
                    id="title"
                    type="text"
                    placeholder="Yoga Instructor"
                    value={form.title}
                    onChange={(event) =>
                      setForm({ ...form, title: event.target.value })
                    }
                    className={INPUT}
                  />
                </div>
                <div className={FIELD}>
                  <label htmlFor="bio" className={LABEL}>
                    Bio
                  </label>
                  <textarea
                    id="bio"
                    rows={8}
                    placeholder="Tell students about yourself. Leave a blank line between paragraphs."
                    value={form.bio}
                    onChange={(event) =>
                      setForm({ ...form, bio: event.target.value })
                    }
                    className={INPUT}
                  />
                </div>
              </>
            )}

            {message && (
              <p className="font-body text-[15px] leading-[24px] text-light-primary">
                {message}
              </p>
            )}
            {error && (
              <p
                role="alert"
                className="font-body text-[15px] leading-[24px] text-light-error"
              >
                {error}
              </p>
            )}

            <div>
              <Button type="submit" variant="charcoal">
                Save Changes
              </Button>
            </div>
          </form>

          {/* Side column */}
          <div className="lg:col-span-5 flex flex-col gap-[32px]">
            {!isTeacher && (
              <div className={CARD}>
                <h2 className={CARD_TITLE}>Liability Waiver</h2>
                {currentUser.waiver?.signedAt ? (
                  <>
                    <p className={BODY}>
                      Signed {formatDate(currentUser.waiver.signedAt)}
                    </p>
                    <p className={BODY}>
                      Emergency contact:{" "}
                      {currentUser.waiver.emergencyContactName} (
                      {currentUser.waiver.emergencyContactPhone})
                    </p>
                  </>
                ) : (
                  <>
                    <p className={BODY}>
                      Not signed yet. You&rsquo;ll need to sign it before
                      booking your first class.
                    </p>
                    <div>
                      <Button href="/waiver" variant="outline">
                        Sign Waiver
                      </Button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Saved poses */}
            <div className={CARD}>
              <h2 className={CARD_TITLE}>Saved Poses</h2>
              {savedPoses.length === 0 ? (
                <p className={BODY}>
                  No saved poses yet.{" "}
                  <Link href="/search" className="text-light-primary underline">
                    Search poses
                  </Link>{" "}
                  to save some.
                </p>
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
              <h2 className={CARD_TITLE}>My Reviews</h2>
              {reviews.length === 0 ? (
                <p className={BODY}>
                  You haven&rsquo;t reviewed any poses yet.
                </p>
              ) : (
                <div className="divide-y divide-light-outline-variant">
                  {reviews.map((review) => (
                    <div
                      key={review._id}
                      className="py-[12px] flex flex-col gap-[4px]"
                    >
                      <div className="flex items-baseline justify-between gap-[16px]">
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
                      <p className={`${BODY} line-clamp-2`}>{review.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
