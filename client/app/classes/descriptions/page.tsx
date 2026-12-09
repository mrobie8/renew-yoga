import Button from "../../components/Button";

const ROW = "py-[32px] grid grid-cols-1 md:grid-cols-12 gap-[24px] items-start";
const NAME_COLUMN = "md:col-span-5 flex flex-col gap-[4px]";
const NAME = "font-display text-[28px] leading-[36px] text-balance";
const LEVEL = `font-body text-[12px] leading-[26px] tracking-[0.75px] font-semibold uppercase text-light-primary tabular-nums`;
const DESCRIPTION =
  "md:col-span-7 font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-[65ch] text-pretty";

export default function ClassDescriptionsPage() {
  return (
    <main>
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
            Class Descriptions
          </h1>
        </div>
      </section>

      <section className="bg-light-surface">
        <div className="max-w-[1024px] mx-auto px-[16px] sm:px-[32px] py-[32px] divide-y divide-light-outline-variant">
          {/* Hot Power */}
          <article className={ROW}>
            <div className={NAME_COLUMN}>
              <h2 className={NAME}>Hot Power Hour / Hot Power Yoga 75 min</h2>
              <span className={LEVEL}>All levels 95–100°F+</span>
            </div>
            <p className={DESCRIPTION}>
              Be prepared to sweat! This powerful flow of vinyasa yoga in the
              heated room will challenge you to your true strength, while deep
              stretching poses will open your body, and savasana (final resting
              pose) will take you to a blissful state. You will feel invigorated
              and peaceful at the same time. This class is for all levels, and
              modifications and advanced options will be offered.
            </p>
          </article>

          {/* Sculpting Flow */}
          <article className={ROW}>
            <div className={NAME_COLUMN}>
              <h2 className={NAME}>Sculpting Flow (Hot)</h2>
              <span className={LEVEL}>All levels 95°F</span>
            </div>
            <p className={DESCRIPTION}>
              This strengthening flow will have you move with weights and fun
              music, perfect for those who want a quick and sweaty workout to
              build muscle strength and endurance.
            </p>
          </article>

          {/* Inferno Hot Pilates */}
          <article className={ROW}>
            <div className={NAME_COLUMN}>
              <h2 className={NAME}>Inferno Hot Pilates</h2>
              <span className={LEVEL}>All levels 95°F</span>
            </div>
            <p className={DESCRIPTION}>
              Inferno Hot Pilates is a fun low impact, high intensity full body
              workout for all fitness levels leaving you feeling completely
              energized.
            </p>
          </article>

          {/* Slow Flow and Restore */}
          <article className={ROW}>
            <div className={NAME_COLUMN}>
              <h2 className={NAME}>Slow Flow and Restore</h2>
              <span className={LEVEL}>All levels 85°F</span>
            </div>
            <p className={DESCRIPTION}>
              This warm flow class will help you find space between poses while
              still retaining the gentle rhythm of a flow class. The pace is
              meditative, emphasizing peace and calm in the body and mind. The
              last portion of class will be dedicated towards deep relaxation
              and renewal with restorative poses that offer more passive
              stretching with healing reiki.
            </p>
          </article>

          {/* Flow and Yin */}
          <article className={ROW}>
            <div className={NAME_COLUMN}>
              <h2 className={NAME}>Flow and Yin</h2>
              <span className={LEVEL}>All levels 85°F</span>
            </div>
            <p className={DESCRIPTION}>
              This class starts with the Vinyasa flow followed by a Yin yoga
              practice that will work deeply into the body. Yin is a form of
              yoga that involves passive, longer held poses to target the deep
              connective tissues: the ligaments, joints, bones and fascia.
              Having the Yin practice in your routine will help your body and
              mind feel open and at peace.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-[1024px] mx-auto px-[32px] py-[48px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px]">
          <p className="font-display text-[28px] leading-[36px]">
            Ready to practice?
          </p>
          <Button href="/classes/schedule">Register for Classes</Button>
        </div>
      </section>
    </main>
  );
}
