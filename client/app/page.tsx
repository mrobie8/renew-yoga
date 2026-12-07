"use client";
import Image from "next/image";
import Button from "./components/Button";

// Shared text styles for this page, so a size change is one edit
const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const ROW_HEADING =
  "font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] md:tracking-[-0.25px]";
const ROW_TEXT =
  "font-body text-[17px] leading-[28px] text-light-on-surface-variant max-w-[65ch]";
const ROW_IMAGE =
  "md:col-span-6 rounded-[8px] overflow-hidden border border-light-outline-variant bg-light-surface";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAccountContext } from "./account/AccountContext";
import * as classesClient from "./classes/client";
import type { ClassSession } from "./classes/client";
import * as detailsClient from "./details/client";
import type { Review } from "./details/client";
import { formatDay, formatTime, formatDate } from "./lib/format";

export default function Home() {
  const { currentUser, loading } = useAccountContext();
  const [classes, setClasses] = useState<ClassSession[]>([]);
  const [recentReviews, setRecentReviews] = useState<Review[]>([]);
  const role = currentUser?.role;

  // Newest reviews for everyone
  useEffect(() => {
    detailsClient
      .findRecentReviews()
      .then((foundReviews) => setRecentReviews(foundReviews));
  }, []);

  // Classes depend on who is visiting
  useEffect(() => {
    if (loading) return;
    const now = new Date();
    if (role === "STUDENT" && currentUser) {
      classesClient.findMyBookings(currentUser._id).then((bookings) =>
        setClasses(
          bookings
            .map((booking) => booking.session)
            .filter(
              (session) =>
                new Date(session.startsAt) >= now &&
                session.status === "SCHEDULED",
            )
            .sort(
              (a, b) =>
                new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
            )
            .slice(0, 3),
        ),
      );
    } else if (role === "TEACHER" && currentUser) {
      classesClient
        .findSessions({ teacher: currentUser._id, from: now.toISOString() })
        .then((sessions) => setClasses(sessions.slice(0, 3)));
    } else {
      classesClient
        .findSessions({ from: now.toISOString() })
        .then((sessions) =>
          setClasses(
            sessions
              .filter((session) => session.status === "SCHEDULED")
              .slice(0, 5),
          ),
        );
    }
  }, [loading, currentUser?._id, role, currentUser]);

  const classesTitle =
    role === "STUDENT"
      ? "Your Next Classes"
      : role === "TEACHER"
        ? "Your Next Classes to Teach"
        : "Upcoming Classes";
  const classesHref =
    role === "STUDENT"
      ? "/bookings"
      : role === "TEACHER"
        ? "/teach"
        : "/classes/schedule";
  const classesLinkLabel =
    role === "STUDENT"
      ? "My Bookings"
      : role === "TEACHER"
        ? "See all"
        : "Full schedule";
  return (
    <main>
      <section className="relative w-full min-h-[640px] flex items-end overflow-hidden">
        <Image
          src="/images/hero.png"
          alt="Yoga students practicing in the Renew Yoga studio"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-linear-to-tr from-light-scrim/75 via-light-scrim/40 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1152px] mx-auto px-[32px] py-[64px] flex flex-col items-start gap-[16px]">
          <span
            className={`${EYEBROW} px-[16px] py-[4px] rounded-[4px] bg-light-primary-container text-light-on-primary-container`}
          >
            New Client Special
          </span>
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px] text-light-on-primary max-w-[672px] text-balance">
            $35.00 for 2 Weeks Unlimited Core Classes
          </h1>
          <p className="font-body text-[17px] leading-[28px] text-light-surface-container-high max-w-[576px] text-pretty">
            Renew your body, mind, and spirit at Renew Yoga: hot power vinyasa,
            pilates, restorative, and yin in Vinnin Square.
          </p>
          <Button href="/classes/schedule" className="mt-[4px] shadow-md">
            Check Schedule &amp; Register Now!
          </Button>
        </div>
      </section>

      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[32px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
          <p className="font-display text-[28px] leading-[36px]">
            Renew your body, mind, and spirit at Renew Yoga!
          </p>
          <span className={`${EYEBROW} text-brand-lime shrink-0`}>
            Vinnin Square • Salem, MA
          </span>
        </div>
      </section>

      <section className="bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[32px] divide-y divide-light-outline-variant">
          <div className="py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
            <div className={ROW_IMAGE}>
              <Image
                src="/images/classes.jpg"
                alt="Group yoga class practicing downward dog"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="md:col-span-6 flex flex-col items-start gap-[16px] md:pl-[24px]">
              <span className={`${EYEBROW} text-light-primary`}>
                Online Booking
              </span>
              <h2 className={ROW_HEADING}>Sign Up for Classes Online</h2>
              <p className={ROW_TEXT}>
                Browse the daily schedule and reserve your mat in seconds for
                heated vinyasa, pilates, or gentle restorative flows.
              </p>
              <Button
                href="/classes/schedule"
                variant="outline"
                className="mt-[4px]"
              >
                View Schedule
              </Button>
            </div>
          </div>

          <div className="py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
            <div className={`${ROW_IMAGE} md:order-2`}>
              <Image
                src="/images/studio.jpg"
                alt="Renew Yoga studio reception area"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="md:col-span-6 md:order-1 flex flex-col items-start gap-[16px] md:pr-[24px]">
              <span className={`${EYEBROW} text-light-primary`}>
                First Visit Guide
              </span>
              <h2 className={ROW_HEADING}>New to Renew?</h2>
              <p className={ROW_TEXT}>
                Get oriented before your first class: learn about our Vinnin
                Square studio, what to bring, and how to start your $35.00 intro
                pass.
              </p>
              <Button
                href="/about/studio-policies"
                variant="outline"
                className="mt-[4px]"
              >
                Start Here
              </Button>
            </div>
          </div>

          <div className="py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
            <div className={ROW_IMAGE}>
              <Image
                src="/images/events.jpg"
                alt="Yoga students practicing standing dancer pose"
                width={800}
                height={600}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="md:col-span-6 flex flex-col items-start gap-[16px] md:pl-[24px]">
              <span className={`${EYEBROW} text-light-primary`}>Community</span>
              <h2 className={ROW_HEADING}>Meet Our Team</h2>
              <p className={ROW_TEXT}>
                Get to know the certified, caring instructors who guide every
                class at Renew Yoga.
              </p>
              <Button
                href="/about/our-team"
                variant="outline"
                className="mt-[4px]"
              >
                Meet the Team
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-start">
          <div className="md:col-span-5 flex flex-col gap-[8px]">
            {/* <span className={`${EYEBROW} text-brand-lime`}>About the Studio</span> */}
            <h2 className={`${ROW_HEADING} text-balance`}>
              BREATHE, FLOW, DETOX, and FEEL GOOD!
            </h2>
          </div>
          <p className="md:col-span-7 font-body text-[17px] leading-[28px] text-on-surface-charcoal/90 max-w-[65ch] text-pretty">
            Renew Yoga is one of the best yoga studios in the Boston North Shore
            that offers hot power vinyasa yoga and pilates classes and other
            gentle yoga classes like restorative and yin for all levels. Try our
            yoga classes to strengthen your body and find inner peace, clarity
            and calm. It is conveniently located in Vinnin Square with ample
            parking space.
          </p>
        </div>
      </section>

      {/* This week: changes with who is visiting */}
      <section className="bg-light-surface">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[48px] items-start">
          {/* Classes */}
          <div className="lg:col-span-7 flex flex-col gap-[16px]">
            <div className="flex items-baseline justify-between gap-[16px]">
              <h2 className={ROW_HEADING}>{classesTitle}</h2>
              <Link
                href={classesHref}
                className="font-body text-[14px] leading-[20px] font-semibold text-light-primary hover:underline whitespace-nowrap"
              >
                {classesLinkLabel}
              </Link>
            </div>

            {classes.length === 0 ? (
              <div className="flex flex-col items-start gap-[16px]">
                <p className={ROW_TEXT}>
                  {role === "STUDENT"
                    ? "You haven't booked any upcoming classes yet."
                    : "No upcoming classes right now."}
                </p>
                {role !== "TEACHER" && (
                  <Button href="/classes/schedule" variant="outline">
                    View Schedule
                  </Button>
                )}
              </div>
            ) : (
              <div className="rounded-[12px] border border-light-outline-variant divide-y divide-light-outline-variant">
                {classes.map((session) => (
                  <div
                    key={session._id}
                    className="px-[20px] py-[12px] grid grid-cols-[96px_1fr] items-center gap-[16px]"
                  >
                    <div className="flex flex-col font-body text-[13px] leading-[20px] tabular-nums">
                      <span>{formatDay(session.startsAt)}</span>
                      <span className="text-light-on-surface-variant">
                        {formatTime(session.startsAt)}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-body text-[15px] leading-[24px] font-semibold">
                        {session.title}
                      </span>
                      {session.teacher && role !== "TEACHER" && (
                        <span className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                          with{" "}
                          <Link
                            href={`/profile/${session.teacher._id}`}
                            className="text-light-primary hover:underline"
                          >
                            {session.teacher.firstName}{" "}
                            {session.teacher.lastName}
                          </Link>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Newest reviews */}
          <div className="lg:col-span-5 flex flex-col gap-[16px] border-t border-light-outline-variant pt-[48px] lg:border-t-0 lg:pt-0 lg:border-l lg:pl-[48px]">
            <h2 className={ROW_HEADING}>Newest Reviews</h2>
            {recentReviews.length === 0 ? (
              <p className={ROW_TEXT}>
                No reviews yet.{" "}
                <Link href="/search" className="text-light-primary underline">
                  Find a pose
                </Link>{" "}
                and share how it feels.
              </p>
            ) : (
              recentReviews.map((review) => (
                <article
                  key={review._id}
                  className="rounded-[12px] border border-light-outline-variant p-[20px] flex flex-col gap-[4px]"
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
                  <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant line-clamp-2">
                    {review.text}
                  </p>
                  {review.author && (
                    <Link
                      href={`/profile/${review.author._id}`}
                      className="font-body text-[13px] leading-[20px] text-light-on-surface-variant hover:text-light-primary hover:underline"
                    >
                      {review.author.firstName} {review.author.lastName}
                    </Link>
                  )}
                </article>
              ))
            )}
          </div>
        </div>
      </section>
      {/* Project info link (required by the course) */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[24px] flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            This site is a CS 4550 final project.
          </p>
          <Button href="/project" variant="outline">
            About This Project
          </Button>
        </div>
      </section>
    </main>
  );
}
