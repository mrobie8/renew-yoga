"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Button from "../components/Button";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../classes/client";
import type { ClassSession, RosterStudent } from "../classes/client";
import { formatDay, formatTime } from "../lib/format";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const CARD =
  "bg-light-surface rounded-[12px] border border-light-outline-variant p-[20px] sm:p-[32px] flex flex-col gap-[12px] sm:gap-[16px]";
const CARD_TITLE =
  "font-display text-[22px] leading-[30px] sm:text-[28px] sm:leading-[36px]";
const FIELD = "flex flex-col gap-[4px] min-w-0";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const INPUT =
  "w-full min-w-0 rounded-[8px] border border-light-outline-variant bg-light-surface px-[12px] sm:px-[16px] py-[10px] font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";
const BODY =
  "font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-light-on-surface-variant";
const SMALL_LINK =
  "font-body text-[13px] leading-[20px] font-semibold hover:underline";
const EMPTY_FORM = {
  title: "Hot Power Yoga",
  date: "",
  time: "",
  durationMin: 60,
  capacity: 20,
};

// Turn a saved date into the values date/time inputs expect: "2026-12-07" and "18:00"
const pad = (number: number) => String(number).padStart(2, "0");
const toDateInput = (iso: string) => {
  const date = new Date(iso);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};
const toTimeInput = (iso: string) => {
  const date = new Date(iso);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export default function TeachPage() {
  const { currentUser, loading } = useAccountContext();
  const router = useRouter();
  const [sessions, setSessions] = useState<ClassSession[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [rosters, setRosters] = useState<Record<string, RosterStudent[]>>({});

  const isTeacher = currentUser?.role === "TEACHER";

  // Teachers only: logged-out visitors go to login, students go to their profile
  useEffect(() => {
    if (!loading && !isTeacher) {
      router.push(currentUser ? "/profile" : "/login");
    }
  }, [loading, isTeacher, currentUser, router]);

  const loadSessions = async () => {
    if (!currentUser) return;
    const mySessions = await client.findSessions({
      teacher: currentUser._id,
      from: new Date().toISOString(),
    });
    setSessions(mySessions);

    const rosterLists = await Promise.all(
      mySessions.map((session) => client.findRoster(session._id)),
    );
    const rostersById: Record<string, RosterStudent[]> = {};
    mySessions.forEach((session, index) => {
      rostersById[session._id] = rosterLists[index];
    });
    setRosters(rostersById);
  };

  useEffect(() => {
    if (isTeacher) {
      loadSessions();
    }
  }, [isTeacher]);

  const startEditing = (session: ClassSession) => {
    setEditingId(session._id);
    setForm({
      title: session.title,
      date: toDateInput(session.startsAt),
      time: toTimeInput(session.startsAt),
      durationMin: session.durationMin,
      capacity: session.capacity,
    });
    setMessage("");
    setError("");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    const session = {
      title: form.title,
      startsAt: new Date(`${form.date}T${form.time}`).toISOString(),
      durationMin: Number(form.durationMin),
      capacity: Number(form.capacity),
    };
    try {
      if (editingId) {
        await client.updateSession({ ...session, _id: editingId });
        setMessage("Class updated.");
      } else {
        await client.createSession(session);
        setMessage("Class added.");
      }
      resetForm();
      await loadSessions();
    } catch {
      setError("Could not save the class. Please try again.");
    }
  };

  const setStatus = async (
    session: ClassSession,
    status: "SCHEDULED" | "CANCELLED",
  ) => {
    await client.updateSession({ _id: session._id, status });
    await loadSessions();
  };

  const remove = async (session: ClassSession) => {
    if (
      !window.confirm(
        `Delete ${session.title} on ${formatDay(session.startsAt)}? This can't be undone.`,
      )
    )
      return;
    await client.deleteSession(session._id);
    if (editingId === session._id) resetForm();
    await loadSessions();
  };

  if (loading || !isTeacher) {
    return (
      <main className="flex-1 max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[40px] sm:py-[64px]">
        <p className={BODY}>Loading…</p>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col">
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>Teach</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            My Classes
          </h1>
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[32px] sm:py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] sm:gap-[32px] items-start">
          {/* Add / edit form */}
          <form onSubmit={save} className={`${CARD} lg:col-span-5`}>
            <h2 className={CARD_TITLE}>
              {editingId ? "Edit Class" : "Add a Class"}
            </h2>

            <div className={FIELD}>
              <label htmlFor="title" className={LABEL}>
                Class
              </label>
              <select
                id="title"
                value={form.title}
                onChange={(event) =>
                  setForm({ ...form, title: event.target.value })
                }
                className={INPUT}
              >
                <option>Hot Power Hour</option>
                <option>Hot Power Yoga</option>
                <option>Sculpting Flow (Hot)</option>
                <option>Inferno Hot Pilates</option>
                <option>Slow Flow and Restore</option>
                <option>Flow and Yin</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px]">
              <div className={FIELD}>
                <label htmlFor="date" className={LABEL}>
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
              <div className={FIELD}>
                <label htmlFor="time" className={LABEL}>
                  Start Time
                </label>
                <input
                  id="time"
                  type="time"
                  required
                  value={form.time}
                  onChange={(event) =>
                    setForm({ ...form, time: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[12px] sm:gap-[16px]">
              <div className={FIELD}>
                <label htmlFor="duration" className={LABEL}>
                  Length (min)
                </label>
                <input
                  id="duration"
                  type="number"
                  min={15}
                  step={15}
                  required
                  placeholder="60"
                  value={form.durationMin}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      durationMin: Number(event.target.value),
                    })
                  }
                  className={INPUT}
                />
              </div>
              <div className={FIELD}>
                <label htmlFor="capacity" className={LABEL}>
                  Spots
                </label>
                <input
                  id="capacity"
                  type="number"
                  min={1}
                  required
                  placeholder="20"
                  value={form.capacity}
                  onChange={(event) =>
                    setForm({ ...form, capacity: Number(event.target.value) })
                  }
                  className={INPUT}
                />
              </div>
            </div>

            {message && (
              <p className="font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-light-primary">
                {message}
              </p>
            )}
            {error && (
              <p
                role="alert"
                className="font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-light-error"
              >
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-[8px]">
              <Button type="submit" variant="charcoal">
                {editingId ? "Save Changes" : "Add Class"}
              </Button>
              {editingId && (
                <Button variant="outline" onClick={resetForm}>
                  Cancel Editing
                </Button>
              )}
            </div>
          </form>

          {/* My upcoming classes */}
          <div className={`${CARD} lg:col-span-7`}>
            <h2 className={CARD_TITLE}>Upcoming</h2>
            {sessions.length === 0 && (
              <p className={BODY}>
                You have no upcoming classes. Add one with the form.
              </p>
            )}

            <div className="divide-y divide-light-outline-variant">
              {sessions.map((session) => {
                const isCancelled = session.status === "CANCELLED";
                const roster = rosters[session._id] ?? [];
                return (
                  <div
                    key={session._id}
                    className="py-[14px] sm:py-[20px] grid grid-cols-1 sm:grid-cols-[104px_1fr_auto] gap-[6px] sm:gap-[24px] items-start"
                  >
                    <div className="flex sm:flex-col gap-[8px] sm:gap-0 font-body text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] tabular-nums">
                      <span className="text-light-on-surface font-semibold sm:font-normal">
                        {formatDay(session.startsAt)}
                      </span>
                      <span className="text-light-on-surface-variant">
                        {formatTime(session.startsAt)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-[2px] sm:gap-[4px] min-w-0">
                      <div className="flex flex-wrap items-center gap-[8px]">
                        <span
                          className={`font-body text-[15px] leading-[22px] sm:text-[17px] sm:leading-[24px] font-semibold ${
                            isCancelled
                              ? "line-through text-light-on-surface-variant"
                              : ""
                          }`}
                        >
                          {session.title}
                        </span>
                        {isCancelled && (
                          <span className="px-[8px] py-[2px] rounded-[4px] bg-light-error/10 text-light-error font-body text-[11px] leading-[16px] font-semibold uppercase">
                            Cancelled
                          </span>
                        )}
                      </div>
                      <span className="font-body text-[13px] leading-[18px] sm:text-[14px] sm:leading-[20px] text-light-on-surface-variant">
                        {session.durationMin} min ·{" "}
                        {roster.length === 0
                          ? "No bookings yet"
                          : roster.map((student, index) => (
                              <span key={student._id}>
                                {index > 0 && ", "}
                                <Link
                                  href={`/profile/${student._id}`}
                                  className="text-light-primary hover:underline"
                                >
                                  {student.firstName} {student.lastName}
                                </Link>
                              </span>
                            ))}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px] pt-[4px] sm:pt-0 sm:flex-col sm:items-end sm:gap-[8px]">
                      <span className="px-[10px] py-[2px] rounded-full bg-light-primary-container text-light-on-primary-container font-body text-[12px] leading-[18px] sm:text-[13px] sm:leading-[20px] tabular-nums whitespace-nowrap">
                        {roster.length} / {session.capacity} booked
                      </span>
                      <div className="flex gap-[12px]">
                        <button
                          type="button"
                          onClick={() => startEditing(session)}
                          className={`${SMALL_LINK} text-light-primary`}
                        >
                          Edit
                        </button>
                        {isCancelled ? (
                          <button
                            type="button"
                            onClick={() => setStatus(session, "SCHEDULED")}
                            className={`${SMALL_LINK} text-light-primary`}
                          >
                            Reinstate
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setStatus(session, "CANCELLED")}
                            className={`${SMALL_LINK} text-light-on-surface-variant`}
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => remove(session)}
                          className={`${SMALL_LINK} text-light-error`}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}