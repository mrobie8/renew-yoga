import Image from "next/image";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const HEADING =
  "font-display text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] md:tracking-[-0.25px]";
const BODY_LG = "font-body text-[17px] leading-[28px] max-w-[65ch] text-pretty";
const LINK =
  "text-light-primary font-semibold underline hover:text-light-on-primary-container";

export default function OurStoryPage() {
  return (
    <main>
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>About Renew Yoga</span>
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
            Our Story
          </h1>
        </div>
      </section>

      {/* Welcome + studio benefits */}
      <section className="bg-light-surface">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[32px] items-start">
          <div className="lg:col-span-5 flex flex-col gap-[16px]">
            {/* <span className={`${EYEBROW} text-light-primary`}>The Studio</span> */}
            <h2 className={`${HEADING} text-balance`}>
              Welcome to Renew Yoga!
            </h2>
            <p className={`${BODY_LG} text-light-on-surface-variant`}>
              We offer hot power Vinyasa yoga and pilates classes as well as
              other special yoga and wellness classes, focusing on whole body
              &amp; mind well being. Great care has been put into the studio and
              the programs to foster physical health and inner peace for
              everyone who comes into the studio.
            </p>
          </div>

          <ul className="lg:col-span-7 flex flex-col gap-[24px]">
            <li className="flex items-start gap-[16px]">
              <span
                className="w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Yoga Panel (Low EMFR far infrared heating panel specially
                designed for yoga) creates therapeutic environment with a
                multitude of health benefits. The gentle rise in core
                temperature will detoxify the body at the cellular level,
                releasing toxins and strengthening the body&rsquo;s immune
                system. It also stimulates blood flow, decreases inflammation,
                and has a host of anti-aging benefits.{" "}
                <a
                  href="https://yogapanels.com/why-infrared-yoga/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  See the benefits of infrared Yoga Panel.
                </a>
              </p>
            </li>
            <li className="flex items-start gap-[16px]">
              <span
                className="w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Materials used for the studio space were carefully chosen to be
                low or no VOC for a healthier environment.
              </p>
            </li>
            <li className="flex items-start gap-[16px]">
              <span
                className="w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Sweating under infrared heating with special yoga breathing
                practice promotes deep physical detoxification and accelerated
                healing.
              </p>
            </li>
            <li className="flex items-start gap-[16px]">
              <span
                className="w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Hot yoga may help reduce depressive symptoms.{" "}
                <a
                  href="https://news.harvard.edu/gazette/story/2023/10/heated-yoga-may-reduce-depression-in-adults/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  See Harvard news &ldquo;Hot yoga potent antidepressant in
                  study&rdquo;
                </a>
              </p>
            </li>
            <li className="flex items-start gap-[16px]">
              <span
                className="w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
                Caring instructors are certified and knowledgeable, and joyfully
                guide each and every student to experience their own journey to
                a healthier body &amp; mind at their own level.
              </p>
            </li>
          </ul>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
          <div className="md:col-span-6 rounded-[8px] overflow-hidden border border-light-outline-variant bg-light-surface">
            <Image
              src="/images/team.jpeg"
              alt="Renew Yoga teaching team and community smiling together in the studio"
              width={800}
              height={600}
              className="w-full aspect-[4/3] object-cover object-center"
            />
          </div>
          <div className="md:col-span-6 flex flex-col items-start gap-[16px] md:pl-[24px]">
            {/* <span className={`${EYEBROW} text-light-primary`}>Community &amp; Purpose</span> */}
            <h2 className={HEADING}>Our Mission</h2>
            <p className={`${BODY_LG} text-light-on-surface-variant`}>
              Our mission is to provide a warm and welcoming space where yoga
              practice and other mindful wellness programs promote physical well
              being and peace of mind. We share our love and knowledge, and
              create a non-judgemental environment for students of all levels
              and abilities to explore their own personal journey and
              transformation towards a healthy and balanced body, mind & spirit.
            </p>
          </div>
        </div>
      </section>

      {/* My Story */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[64px] grid grid-cols-1 md:grid-cols-12 gap-[32px] items-center">
          <div className="md:col-span-7 flex flex-col items-start gap-[16px]">
            {/* <span className={`${EYEBROW} text-brand-lime`}>Founder&rsquo;s Note</span> */}
            <h2 className={HEADING}>My Story</h2>
            <p className={`${BODY_LG} text-on-surface-charcoal/90`}>
              In 2001, I discovered the amazing healing power of yoga when I
              attended my first yoga class at Baptiste studio in Cambridge, MA.
              I knew almost immediately that Yoga was my passion, and that
              helping others discover the healing and therapeutic powers of yoga
              would be my calling in life. In 2019 my dream finally became a
              reality when, with the help of family and friends, I opened Renew
              Yoga, a place where we believe in yoga and its power to renew your
              optimal health and spirit.
            </p>
            <span className="font-display text-[28px] leading-[36px] text-brand-lime">
              - Maki
            </span>
          </div>
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="w-full max-w-[384px] rounded-[8px] overflow-hidden border border-dark-outline-variant shadow-md bg-surface-charcoal">
              <Image
                src="/images/teachers/maki.jpeg"
                alt="Maki, founder of Renew Yoga, smiling in the studio"
                width={600}
                height={600}
                className="w-full aspect-square object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
