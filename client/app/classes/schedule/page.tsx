"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../../components/Button";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";
import type { ClassSession } from "../client";
import { formatDay, formatTime } from "../../lib/format";

const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function SchedulePage() {
  const { currentUser } = useAccountContext();
  const router = useRouter();
  const [sessions, setSessions] = useState<ClassSession[]>([]);
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isStudent = currentUser?.role === "STUDENT";

  useEffect(() => {
    client
      .findSessions({ from: new Date().toISOString() })
      .then((foundSessions) => setSessions(foundSessions))
      .catch(() => setError("Could not load the schedule. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  // Which classes has this student already booked?
  useEffect(() => {
    if (currentUser && isStudent) {
      client
        .findMyBookings(currentUser._id)
        .then((bookings) =>
          setBookedIds(bookings.map((booking) => booking.session._id)),
        );
    } else {
      setBookedIds([]);
    }
  }, [currentUser, isStudent]);

  const book = async (session: ClassSession) => {
    if (!currentUser) {
      router.push("/login");
      return;
    }
    if (!currentUser.waiver?.signedAt) {
      router.push("/waiver");
      return;
    }
    try {
      await client.bookSession(currentUser._id, session._id);
      setBookedIds([...bookedIds, session._id]);
      setNotice(
        `You're booked for ${session.title} on ${formatDay(session.startsAt)} at ${formatTime(session.startsAt)}.`,
      );
    } catch (err: any) {
      setNotice(
        err.response?.data?.message ??
          "Could not book this class. Please try again.",
      );
    }
  };

  // Group classes by day: [{ day: "Mon, Dec 7", sessions: [...] }, ...]
  const days: { day: string; sessions: ClassSession[] }[] = [];
  sessions.forEach((session) => {
    const day = formatDay(session.startsAt);
    const existing = days.find((group) => group.day === day);
    if (existing) {
      existing.sessions.push(session);
    } else {
      days.push({ day, sessions: [session] });
    }
  });

  return (
    <main className="flex-1 flex flex-col">
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            Class Schedule
          </h1>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
            Memberships and class passes are on the{" "}
            <Link href="/classes/pricing" className="text-brand-lime underline">
              Pricing
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1024px] mx-auto px-[16px] py-[32px] sm:px-[32px] sm:py-[48px] flex flex-col gap-[32px]">
          {notice && (
            <p
              role="status"
              className="px-[16px] py-[12px] rounded-[8px] bg-light-primary-container text-light-on-primary-container font-body text-[15px] leading-[24px]"
            >
              {notice}
            </p>
          )}
          {loading && <p className={BODY}>Loading the schedule…</p>}
          {error && (
            <p
              role="alert"
              className="font-body text-[15px] leading-[24px] text-light-error"
            >
              {error}
            </p>
          )}
          {!loading && !error && sessions.length === 0 && (
            <p className={BODY}>No upcoming classes yet.</p>
          )}

          {days.map((group) => (
            <div key={group.day} className="flex flex-col gap-[8px]">
              <h2 className="font-display text-[22px] leading-[30px] sm:text-[28px] sm:leading-[36px]">
                {group.day}
              </h2>

              <div className="bg-light-surface rounded-[12px] border border-light-outline-variant divide-y divide-light-outline-variant">
                {group.sessions.map((session) => {
                  const isCancelled = session.status === "CANCELLED";
                  const isBooked = bookedIds.includes(session._id);
                  return (
                    <div
                      key={session._id}
                      className="px-[16px] py-[12px] sm:px-[24px] sm:py-[16px] grid grid-cols-[1fr_auto] sm:grid-cols-[88px_1fr_auto] items-center gap-[12px] sm:gap-[16px]"
                    >
                      <span className="hidden sm:block font-body text-[15px] leading-[24px] tabular-nums">
                        {formatTime(session.startsAt)}
                      </span>

                      <div className="flex flex-col min-w-0">
                        {/* Phones: time above the class name */}
                        <span className="sm:hidden font-body text-[13px] leading-[18px] font-semibold text-light-primary tabular-nums">
                          {formatTime(session.startsAt)}
                        </span>
                        <span
                          className={`font-body text-[15px] leading-[22px] sm:text-[17px] sm:leading-[28px] font-semibold ${isCancelled ? "line-through text-light-on-surface-variant" : ""}`}
                        >
                          {session.title}
                        </span>
                        <span className="font-body text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] text-light-on-surface-variant">
                          {session.teacher ? (
                            <>
                              with{" "}
                              <Link
                                href={`/profile/${session.teacher._id}`}
                                className="text-light-primary hover:underline"
                              >
                                {session.teacher.firstName}{" "}
                                {session.teacher.lastName}
                              </Link>
                            </>
                          ) : (
                            "Teacher to be announced"
                          )}
                          {" · "}
                          {session.durationMin} min
                        </span>
                      </div>

                      <div className="text-right">
                        {isCancelled ? (
                          <span className="px-[8px] py-[2px] rounded-[4px] bg-light-error/10 text-light-error font-body text-[12px] leading-[16px] font-semibold uppercase">
                            Cancelled
                          </span>
                        ) : currentUser?.role ===
                          "TEACHER" ? null : isBooked ? (
                          <span className="inline-flex items-center justify-center min-h-[40px] px-[16px] py-[6px] rounded-[8px] border border-light-primary bg-light-primary text-light-on-primary font-body text-[13px] leading-[20px] tracking-[0.25px] font-semibold">
                            Booked
                          </span>
                        ) : (
                          <Button
                            variant="outline"
                            onClick={() => book(session)}
                            size="sm"
                          >
                            Book
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
