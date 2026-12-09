"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/Button";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../classes/client";
import type { Booking } from "../classes/client";
import { formatDay, formatTime } from "../lib/format";

const CARD =
  "bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[8px]";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function BookingsPage() {
  const { currentUser, loading } = useAccountContext();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (!loading && (!currentUser || currentUser.role !== "STUDENT")) {
      router.push(currentUser ? "/profile" : "/login");
    }
  }, [loading, currentUser, router]);

  useEffect(() => {
    if (currentUser?.role === "STUDENT") {
      client
        .findMyBookings(currentUser._id)
        .then((myBookings) => setBookings(myBookings));
    }
  }, [currentUser]);

  const cancel = async (booking: Booking) => {
    if (!currentUser) return;
    await client.cancelBooking(currentUser._id, booking.session._id);
    setBookings(bookings.filter((item) => item._id !== booking._id));
  };

  if (loading || !currentUser || currentUser.role !== "STUDENT") {
    return (
      <main className="flex-1 max-w-[1152px] mx-auto px-[32px] py-[64px]">
        <p className={BODY}>Loading…</p>
      </main>
    );
  }

  const now = new Date();
  const sorted = [...bookings].sort(
    (a, b) =>
      new Date(a.session.startsAt).getTime() -
      new Date(b.session.startsAt).getTime(),
  );
  const upcoming = sorted.filter(
    (booking) => new Date(booking.session.startsAt) >= now,
  );
  const past = sorted
    .filter((booking) => new Date(booking.session.startsAt) < now)
    .reverse();

  return (
    <main className="flex-1 flex flex-col">
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            My Bookings
          </h1>
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1024px] mx-auto px-[16px] py-[32px] sm:px-[32px] sm:py-[48px] flex flex-col gap-[32px]">
          <div className={CARD}>
            <h2 className="font-display text-[28px] leading-[36px]">
              Upcoming
            </h2>
            {upcoming.length === 0 && (
              <div className="flex flex-col items-start gap-[16px]">
                <p className={BODY}>You have no upcoming classes.</p>
                <Button href="/classes/schedule" variant="charcoal">
                  Book a Class
                </Button>
              </div>
            )}
            <div className="divide-y divide-light-outline-variant">
              {upcoming.map((booking) => {
                const session = booking.session;
                const isCancelled = session.status === "CANCELLED";
                return (
                  <div
                    key={booking._id}
                    className="py-[16px] flex items-center justify-between gap-[16px]"
                  >
                    <div className="flex flex-col">
                      <span
                        className={`font-body text-[17px] leading-[28px] font-semibold ${isCancelled ? "line-through text-light-on-surface-variant" : ""}`}
                      >
                        {session.title}
                      </span>
                      <span className="font-body text-[14px] leading-[20px] text-light-on-surface-variant">
                        <span className="font-body tabular-nums">
                          {formatDay(session.startsAt)} ·{" "}
                          {formatTime(session.startsAt)}
                        </span>
                        {session.teacher && (
                          <>
                            {" · with "}
                            <Link
                              href={`/profile/${session.teacher._id}`}
                              className="text-light-primary hover:underline"
                            >
                              {session.teacher.firstName}{" "}
                              {session.teacher.lastName}
                            </Link>
                          </>
                        )}
                      </span>
                    </div>
                    {isCancelled ? (
                      <span className="shrink-0 px-[8px] py-[2px] rounded-[4px] bg-light-error/10 text-light-error font-body text-[12px] leading-[16px] font-semibold uppercase">
                        Cancelled by studio
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => cancel(booking)}
                        className="shrink-0 font-body text-[14px] leading-[20px] font-semibold underline text-light-on-surface-variant hover:text-light-error"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Past */}
          {past.length > 0 && (
            <div className={CARD}>
              <h2 className="font-display text-[28px] leading-[36px]">
                Past Classes
              </h2>
              <div className="divide-y divide-light-outline-variant">
                {past.map((booking) => (
                  <div
                    key={booking._id}
                    className="py-[12px] flex items-center justify-between gap-[16px]"
                  >
                    <span className="font-body text-[15px] leading-[24px]">
                      {booking.session.title}
                    </span>
                    <span className="font-body text-[14px] leading-[20px] text-light-on-surface-variant tabular-nums text-right">
                      {formatDay(booking.session.startsAt)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
