const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const ROW =
  "py-[48px] grid grid-cols-1 lg:grid-cols-12 gap-[16px] lg:gap-[32px]";
const HEADING = "lg:col-span-4 font-display text-[28px] leading-[36px]";
const CONTENT = "lg:col-span-8 flex flex-col gap-[16px]";
const LIST = "list-disc pl-[20px] flex flex-col gap-[16px]";
const ITEM = "pl-[4px]";
const DOT = "w-[6px] h-[6px] rounded-full bg-light-primary mt-[10px] shrink-0";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";
const LEAD = "font-semibold text-light-on-surface";

export default function StudioPoliciesPage() {
  return (
    <main>
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>
            Welcome to Renew Yoga
          </span>
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
            Studio Policies
          </h1>
          <p className="font-body text-[17px] leading-[28px] text-on-surface-charcoal/90 max-w-[65ch]">
            Please review our studio policies &amp; procedures below.
          </p>
        </div>
      </section>

      <section className="bg-light-surface">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] divide-y divide-light-outline-variant">
          <div className={ROW}>
            <h2 className={HEADING}>Before you come to the studio</h2>
            <div className={CONTENT}>
              <ul className={LIST}>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>Self health checkup. </strong>
                    Please stay home if you are unwell and have any flu or
                    Covid-19 like symptoms including but not limited to fever,
                    chills, cough, shortness of breath, headache, sore throat,
                    body aches, nausea, abdominal pain, and/or loss of smell or
                    taste.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>Pre-register for class. </strong>
                    Drop-ins are welcome when space is available.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>
                      Bring your own props if you prefer.{" "}
                    </strong>
                    Limited number of Blocks/Straps are available in the studio
                    as well as Rental Mats &amp; Hand Towels. Please make sure
                    to clean the props thoroughly after each use. Hand
                    towels/yoga towels and water bottles are also available for
                    purchase.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>1 hr cancellation policy. </strong>
                    You will be charged for the core class for any no shows, or
                    if you do not cancel 1 hour prior to class. 2 hr
                    cancellation window for Workshops.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>Waitlist. </strong>
                    When a class is full, you have the option of being put on
                    the waitlist (class pass or payment required, but if you did
                    not make the class, the pass can be used for future
                    classes). Once a spot becomes available, you will be put on
                    the roster in the order of the waitlist, and an email
                    notification will be sent. You can also check your web
                    account (under MY INFO → My Schedule) or MindBody App to
                    check the status of your waitlist.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className={ROW}>
            <h2 className={HEADING}>Checking in &amp; studio protocols</h2>
            <div className={CONTENT}>
              <ul className={LIST}>
                <li className={ITEM}>
                  <p className={BODY}>
                    Check in at the front desk each time you come to the studio
                    even if you registered online or on the app.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Please help keep the studio clean, and please do not leave
                    anything behind.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Please be kind and respectful to everyone in the studio.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className={ROW}>
            <h2 className={HEADING}>Health and safety at the studio</h2>
            <div className={CONTENT}>
              <p className={BODY}>
                We are committed to making the studio as clean and safe as
                possible.
              </p>
              <ul className={LIST}>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>Air purification systems </strong>
                    have been installed for the yoga room and the lobby.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    <strong className={LEAD}>Ventilation </strong>
                    will be turned on as necessary.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    The studio will be cleaned thoroughly after each class.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Teachers and staff will also be staying home if unwell. We
                    will do our best to find a substitute teacher, but it is
                    possible that classes may be canceled. Cancelled classes
                    will be fully refunded.
                  </p>
                </li>
              </ul>
              <p className={`${BODY} italic`}>
                Thank you for your support in helping us keep the studio safe.
              </p>
            </div>
          </div>

          <div className={ROW}>
            <h2 className={HEADING}>Basic etiquette</h2>
            <div className={CONTENT}>
              <ul className={LIST}>
                <li className={ITEM}>
                  <p className={BODY}>
                    Please arrive on time and stay until the end of the class.
                    Be respectful to fellow yogis and to the teacher.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    No cell phone or apple watch in the yoga room.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Shoes are not allowed in the yoga room.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Please refrain from strong perfumes, cologne, and other
                    scents.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className={ROW}>
            <h2 className={HEADING}>What to bring (and not to bring)</h2>
            <div className={CONTENT}>
              <p className={BODY}>
                A yoga mat, water, and a large towel or a yoga towel. Limited
                number of blocks/straps are available, but please bring your own
                if you would like. Limited mat and hand towel rentals are
                available as well as purchase of yoga mats, yoga towels, hand
                towels, and water.
              </p>
              <p className={BODY}>
                Please do not bring valuable items in the studio. We cannot be
                responsible for lost items.
              </p>
            </div>
          </div>

          <div className={ROW}>
            <h2 className={HEADING}>Know before practice</h2>
            <div className={CONTENT}>
              <ul className={LIST}>
                <li className={ITEM}>
                  <p className={BODY}>
                    Make sure you are hydrated before and after class.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Practicing with an empty stomach is recommended, but light
                    snacks should be ok. Avoid heavy meals a few hours before
                    yoga.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Be mindful of your physical capacity and limitations. Move
                    at your own pace with deep breath.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Modify postures or movements as they suit your body and
                    state of mind, and do not strain to attain any posture.
                    Respect your unique body.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Inform your instructor of any health condition(s) that you
                    may have. Consult your physician first if you have any
                    health issues.
                  </p>
                </li>
                <li className={ITEM}>
                  <p className={BODY}>
                    Pregnant women should consult your physician first and
                    should practice only gentle forms of yoga. Refrain from
                    inversions and any pose that compresses the belly. Be
                    careful not to overstretch/overstrain as ligaments and
                    tendons are loose during pregnancy.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
