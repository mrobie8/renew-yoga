"use client";
import { useState } from "react";
import Button from "../components/Button";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const FIELD = "flex flex-col gap-[4px]";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const INPUT =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface px-[16px] py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = `Message from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    window.location.href = `mailto:info@renewyoga.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <main>
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          {/* <span className={`${EYEBROW} text-brand-lime`}>Vinnin Square, Salem</span> */}
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
            Contact Us
          </h1>
        </div>
      </section>

      <section className="bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
          <article className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal rounded-[12px] p-[32px] flex flex-col justify-between gap-[24px]">
            <div className="flex flex-col gap-[8px]">
              {/* <span className={`${EYEBROW} text-brand-lime`}>Studio Directions</span> */}
              <h2 className="font-display text-[36px] leading-[44px]">
                Location
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
                600 Loring Avenue, Vinnin Square, Salem, MA 01970
              </p>
              <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
                The studio is conveniently located in Vinnin Square in the same
                building as TD Bank on the lower level. There is ample parking
                space. Please do not park in front of the Pediatricians office.
              </p>
            </div>
            <iframe
              title="Map showing Renew Yoga at 600 Loring Ave, Salem, MA 01970"
              src="https://maps.google.com/maps?q=600+Loring+Avenue+Salem+MA+01970&t=m&z=15&output=embed"
              loading="lazy"
              className="w-full h-[320px] rounded-[8px] border-0"
            />
          </article>

          {/* Contact form */}
          <article className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[4px]">
              <h2 className="font-display text-[36px] leading-[44px]">
                Contact
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Questions or comments? We&rsquo;ll respond asap.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-[16px]">
              <div className={FIELD}>
                <label htmlFor="name" className={LABEL}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  className={INPUT}
                />
              </div>

              <div className={FIELD}>
                <label htmlFor="email" className={LABEL}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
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
                  Phone Number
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

              <div className={FIELD}>
                <label htmlFor="message" className={LABEL}>
                  Questions or Comments
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="How can we help?"
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  className={INPUT}
                />
              </div>

              <div className="flex flex-wrap items-center gap-[16px]">
                <Button type="submit" variant="charcoal">
                  Submit
                </Button>
                {sent && (
                  <span className="font-body text-[15px] leading-[24px] text-light-primary">
                    Your email app should open with your message ready to send.
                  </span>
                )}
              </div>
            </form>
          </article>
        </div>
      </section>
    </main>
  );
}
