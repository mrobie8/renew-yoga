const EYEBROW = "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const LABEL = `${EYEBROW} text-light-on-surface-variant`;
const VALUE = "font-body text-[17px] leading-[28px]";
const LINK = "text-light-primary underline hover:text-light-on-primary-container break-all";

export default function ProjectInfoPage() {
  return (
    <main className="flex-1 flex flex-col">
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>CS 4550 Final Project</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">About This Project</h1>
          <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85 max-w-[65ch]">
            A full-stack rebuild of the Renew Yoga studio website, built for the Web Development open-ended final project.
          </p>
        </div>
      </section>

      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[760px] mx-auto px-[16px] sm:px-[32px] py-[64px]">
          <dl className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[24px]">
            <div className="flex flex-col gap-[4px]">
              <dt className={LABEL}>Team</dt>
              <dd className={VALUE}>Maya Robie · CS 4550, Section 01 · Fall 2026</dd>
            </div>

            <div className="flex flex-col gap-[4px]">
              <dt className={LABEL}>Front-End Repository</dt>
              <dd className={VALUE}>
                <a href="https://github.com/mrobie8/renew-yoga/tree/main/client" target="_blank" rel="noopener noreferrer" className={LINK}>
                  github.com/mrobie8/renew-yoga/tree/main/client
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-[4px]">
              <dt className={LABEL}>Server Repository</dt>
              <dd className={VALUE}>
                <a href="https://github.com/mrobie8/renew-yoga/tree/main/server" target="_blank" rel="noopener noreferrer" className={LINK}>
                  github.com/mrobie8/renew-yoga/tree/main/server
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-[4px]">
              <dt className={LABEL}>Full Repository &amp; Design Wiki</dt>
              <dd className={VALUE}>
                <a href="https://github.com/mrobie8/renew-yoga" target="_blank" rel="noopener noreferrer" className={LINK}>
                  github.com/mrobie8/renew-yoga
                </a>
              </dd>
            </div>

            <div className="flex flex-col gap-[4px]">
              <dt className={LABEL}>Built With</dt>
              <dd className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Next.js, React, TypeScript, Tailwind CSS · Node.js, Express · MongoDB Atlas with Mongoose · Yoga API for
                pose search
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}