"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../components/Button";
import { useAccountContext } from "../account/AccountContext";
import * as accountClient from "../account/client";
import { formatDate } from "../lib/format";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const FIELD = "flex flex-col gap-[4px]";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const INPUT =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-[16px] py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function WaiverPage() {
  const { currentUser, setCurrentUser, loading } = useAccountContext();
  const router = useRouter();
  const [contact, setContact] = useState({
    emergencyContactName: "",
    emergencyContactPhone: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  // Students only: logged-out visitors go to login, teachers go to their profile
  useEffect(() => {
    if (!loading && (!currentUser || currentUser.role !== "STUDENT")) {
      router.push(currentUser ? "/profile" : "/login");
    }
  }, [loading, currentUser, router]);

  const sign = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentUser) return;
    setError("");
    try {
      const updatedUser = await accountClient.signWaiver(
        currentUser._id,
        contact,
      );
      setCurrentUser(updatedUser);
      router.push("/classes/schedule");
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Could not save your waiver. Please try again.",
      );
    }
  };

  if (loading || !currentUser || currentUser.role !== "STUDENT") {
    return (
      <main className="flex-1 max-w-[1152px] mx-auto px-[32px] py-[64px]">
        <p className={BODY}>Loading…</p>
      </main>
    );
  }

  const canSign =
    contact.emergencyContactName.trim() !== "" &&
    contact.emergencyContactPhone.trim() !== "" &&
    agreed;

  const signedAt = currentUser.waiver?.signedAt;

  return (
    <main className="flex-1 flex flex-col">
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>
            Before Your First Class
          </span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            Liability Waiver
          </h1>
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[760px] mx-auto px-[16px] sm:px-[32px] py-[64px]">
          <div className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[24px]">
            {signedAt ? (
              <>
                <h2 className="font-display text-[28px] leading-[36px]">
                  You&rsquo;re all set
                </h2>
                <p className={BODY}>
                  You signed the waiver on {formatDate(signedAt)}.
                </p>
                <div>
                  <Button href="/classes/schedule" variant="charcoal">
                    Book a Class
                  </Button>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col gap-[12px]">
                  <p className={BODY}>
                    I understand that yoga, including hot yoga, involves
                    physical exertion and heat, and that I should practice
                    within my own limits. I confirm I am in good health or have
                    consulted a physician, and I will tell my instructor about
                    any health conditions or injuries.
                  </p>
                  <p className={BODY}>
                    I voluntarily participate in classes at Renew Yoga and
                    accept the risks involved. I release Renew Yoga, its owners,
                    instructors and staff from liability for any injury or loss
                    that may result from my participation, to the extent allowed
                    by law.
                  </p>
                </div>

                <form onSubmit={sign} className="flex flex-col gap-[16px]">
                  <div className={FIELD}>
                    <label htmlFor="contactName" className={LABEL}>
                      Emergency Contact Name
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      placeholder="Full name"
                      value={contact.emergencyContactName}
                      onChange={(event) =>
                        setContact({
                          ...contact,
                          emergencyContactName: event.target.value,
                        })
                      }
                      className={INPUT}
                    />
                  </div>
                  <div className={FIELD}>
                    <label htmlFor="contactPhone" className={LABEL}>
                      Emergency Contact Phone
                    </label>
                    <input
                      id="contactPhone"
                      type="tel"
                      required
                      placeholder="(978) 555-0123"
                      value={contact.emergencyContactPhone}
                      onChange={(event) =>
                        setContact({
                          ...contact,
                          emergencyContactPhone: event.target.value,
                        })
                      }
                      className={INPUT}
                    />
                  </div>

                  <label className="flex items-start gap-[8px] font-body text-[15px] leading-[24px] cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(event) => setAgreed(event.target.checked)}
                      className="mt-[5px] accent-light-primary"
                    />
                    I have read and agree to the waiver above.
                  </label>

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
                      disabled={!canSign}
                    >
                      Sign Waiver
                    </Button>{" "}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
