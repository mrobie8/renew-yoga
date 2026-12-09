const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const BUTTON =
  "bg-brand-lime text-light-secondary hover:bg-light-surface inline-flex items-center justify-center text-center w-full sm:w-auto min-h-[44px] px-[20px] sm:px-[24px] py-[10px] rounded-[8px] font-body text-[14px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 ease-out";

const DARK_CARD =
  "rounded-[12px] border p-[20px] sm:p-[32px] flex flex-col justify-between gap-[20px] sm:gap-[24px] bg-surface-charcoal/90";
const DARK_TITLE =
  "font-display text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px]";
const BIG_PRICE =
  "font-display text-[28px] leading-[36px] sm:text-[36px] sm:leading-[44px] text-brand-lime tabular-nums";
const PRICE_NOTE =
  "font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-on-surface-charcoal/85";
const DARK_NOTES =
  "list-disc pl-[18px] flex flex-col gap-[6px] font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-on-surface-charcoal/80 border-t border-dark-outline-variant pt-[16px]";
const LIGHT_CARD =
  "bg-light-surface rounded-[12px] border border-light-outline-variant p-[20px] sm:p-[32px] flex flex-col gap-[12px] sm:gap-[16px]";
const LIGHT_TITLE =
  "font-display text-[26px] leading-[34px] sm:text-[36px] sm:leading-[44px]";
const LIGHT_NOTES =
  "font-body text-[14px] leading-[22px] sm:text-[15px] sm:leading-[24px] text-light-on-surface-variant";
const ROW =
  "py-[12px] sm:py-[16px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-[8px] sm:gap-[16px]";
const ROW_SIMPLE =
  "py-[12px] sm:py-[16px] flex items-center justify-between gap-[16px]";
const ROW_NAME =
  "font-body text-[15px] leading-[22px] sm:text-[17px] sm:leading-[28px] font-semibold";
const ROW_RIGHT = "flex items-center justify-end gap-[12px] sm:gap-[16px]";
const PRICE =
  "font-body text-[14px] leading-[20px] sm:text-[15px] sm:leading-[24px] text-light-primary tabular-nums text-right";
const PURCHASE =
  "inline-flex items-center justify-center shrink-0 whitespace-nowrap min-h-[36px] px-[14px] sm:px-[16px] py-[6px] rounded-[8px] bg-light-secondary text-light-on-secondary font-body text-[13px] leading-[20px] font-semibold hover:bg-light-primary transition-colors duration-150 ease-out";

export default function PricingPage() {
  return (
    <main>
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col gap-[24px] sm:gap-[32px]">
          <div className="flex flex-col items-start gap-[8px]">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
              Pricing
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] sm:gap-[32px]">
            {/* Membership */}
            <article className={`${DARK_CARD} border-brand-lime`}>
              <div className="flex flex-col gap-[16px]">
                <div className="flex flex-col gap-[4px]">
                  <span className={`${EYEBROW} text-brand-lime`}>
                    Best Deal
                  </span>
                  <h2 className={DARK_TITLE}>Membership</h2>
                  <p className={`${PRICE_NOTE} italic`}>
                    Unlimited access to core classes
                  </p>
                </div>
                <div className="flex flex-col gap-[4px]">
                  <p className="flex flex-wrap items-baseline gap-x-[8px]">
                    <span className={BIG_PRICE}>$159.00</span>
                    <span className={PRICE_NOTE}>/month · Monthly membership</span>
                  </p>
                  <p className={PRICE_NOTE}>
                    Student: <span className="tabular-nums">$145.00/mo</span>{" "}
                    (full-time students under 25 yrs old)
                  </p>
                </div>
                <ul className={DARK_NOTES}>
                  <li>4 month minimum auto payment</li>
                  <li>
                    If you come more than 2+ times/wk, better deal than 10 class
                    pass (2/wk = $19.88/class, 3/wk = $13.25/class, 4/wk =
                    $9.94/class, 5/wk = $7.95/class)
                  </li>
                  <li>
                    Does not include Special Classes, Workshops &amp; Events
                  </li>
                  <li>
                    &ldquo;Occasional&rdquo; mat rental is free for members (if
                    you forget)
                  </li>
                  <li>
                    Student membership: valid High School or College Student ID
                    required, and sold only at the studio or via email
                  </li>
                </ul>
              </div>
              <div>
                <a
                  href="http://clients.mindbodyonline.com/ws.asp?studioid=888554&stype=40"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BUTTON}
                >
                  Learn More
                </a>
              </div>
            </article>

            {/* New Client Special */}
            <article className={`${DARK_CARD} border-dark-outline-variant`}>
              <div className="flex flex-col gap-[16px]">
                <div className="flex flex-col gap-[4px]">
                  <span className={`${EYEBROW} text-brand-lime`}>
                    First Visit
                  </span>
                  <h2 className={DARK_TITLE}>New Client Special</h2>
                </div>
                <p className="flex flex-col gap-[4px]">
                  <span className={BIG_PRICE}>$35.00</span>
                  <span className={PRICE_NOTE}>
                    Unlimited core classes for 2 weeks (14 days)
                  </span>
                </p>
                <ul className={DARK_NOTES}>
                  <li>Must be new to the studio &amp; can be used only once</li>
                  <li>
                    Does not include Special Classes, Workshops &amp; Events
                  </li>
                </ul>
              </div>
              <div>
                <a
                  href="https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=41&sTG=22&prodId=101016"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={BUTTON}
                >
                  Purchase A New Client Special Today
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[40px] sm:py-[64px] grid grid-cols-1 lg:grid-cols-2 gap-[24px] sm:gap-[32px] items-start">
          {/* In-studio classes */}
          <article className={LIGHT_CARD}>
            <h2 className={LIGHT_TITLE}>Purchase In-Studio Classes</h2>
            <p className={LIGHT_NOTES}>
              Class passes are valid for 6 months. Does not include special
              classes, workshops &amp; events.
            </p>
            <div className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
              <div className={ROW}>
                <span className={ROW_NAME}>Drop In</span>
                <div className={ROW_RIGHT}>
                  <span className={PRICE}>$27.00/class</span>
                  <a
                    href="https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=43&prodid=100003"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PURCHASE}
                  >
                    Purchase
                  </a>
                </div>
              </div>
              <div className={ROW}>
                <span className={ROW_NAME}>10 Class Pass</span>
                <div className={ROW_RIGHT}>
                  <span className={PRICE}>$209.00 ($20.90/class)</span>
                  <a
                    href="https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=43&prodid=100004"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PURCHASE}
                  >
                    Purchase
                  </a>
                </div>
              </div>
              <div className={ROW}>
                <span className={ROW_NAME}>5 Class Pass</span>
                <div className={ROW_RIGHT}>
                  <span className={PRICE}>$118.00 ($23.60/class)</span>
                  <a
                    href="https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=43&prodid=100002"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PURCHASE}
                  >
                    Purchase
                  </a>
                </div>
              </div>
              <div className={ROW}>
                <span className={ROW_NAME}>One Month Unlimited</span>
                <div className={ROW_RIGHT}>
                  <span className={PRICE}>$189.00/month (No Contract)</span>
                  <a
                    href="https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=43&prodid=100016"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={PURCHASE}
                  >
                    Purchase
                  </a>
                </div>
              </div>
            </div>
          </article>

          {/* Student pricing */}
          <article className={LIGHT_CARD}>
            <h2 className={LIGHT_TITLE}>Student Pricing</h2>
            <p className={LIGHT_NOTES}>
              For full-time students under 25 years old. Valid High School or
              College Student ID required (unless 15 and under).
            </p>
            <p className={LIGHT_NOTES}>
              Sold only at studio or by emailing the student ID to{" "}
              <a
                href="mailto:info@renewyoga.net"
                className="text-light-primary underline"
              >
                info@renewyoga.net
              </a>
              .
            </p>
            <p className={LIGHT_NOTES}>
              Does not include special classes, workshops &amp; events.
            </p>
            <div className="divide-y divide-light-outline-variant border-t border-light-outline-variant">
              <div className={ROW_SIMPLE}>
                <span className={ROW_NAME}>Drop In</span>
                <span className={PRICE}>$23.00/class</span>
              </div>
              <div className={ROW_SIMPLE}>
                <span className={ROW_NAME}>10 Class Pass</span>
                <span className={PRICE}>$185.00 ($18.50/class)</span>
              </div>
              <div className={ROW_SIMPLE}>
                <span className={ROW_NAME}>One Month Unlimited</span>
                <span className={PRICE}>$165.00 (No Contract)</span>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}