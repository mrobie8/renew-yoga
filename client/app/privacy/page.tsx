const HEADING = "font-display text-[28px] leading-[36px] mt-[32px] mb-[8px]";
const TEXT =
  "font-body text-[17px] leading-[28px] text-light-on-surface-variant";

export default function PrivacyPage() {
  return (
    <main className="max-w-[760px] mx-auto px-[32px] py-[64px]">
      <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
        Privacy Policy
      </h1>
      <p className="font-body text-[14px] leading-[20px] text-light-on-surface-variant mt-[8px]">
        Last updated: December 2026
      </p>

      <h2 className={HEADING}>What we collect</h2>
      <p className={TEXT}>
        When you create an account we store your username, password, name,
        email, phone number and role (student or teacher). Students who sign the
        liability waiver also give an emergency contact. We also store the
        classes you book, the poses you save as favorites and the reviews you
        write.
      </p>

      <h2 className={HEADING}>How we use it</h2>
      <p className={TEXT}>
        Your information is used only to run this site: logging you in, managing
        class bookings and showing your profile, favorites and reviews. We do
        not sell or share your information.
      </p>

      <h2 className={HEADING}>What other people can see</h2>
      <p className={TEXT}>
        Teacher profiles show their photo, title, bio and upcoming classes to
        everyone. Student profiles show only your name to visitors who
        aren&rsquo;t logged in; logged-in members can also see your saved poses
        and reviews. Studio teachers can see a student&rsquo;s email, phone
        number and whether the waiver is signed, so the studio can reach
        students about classes. Your password and emergency contact are never
        shown to anyone else.
      </p>

      <h2 className={HEADING}>Cookies and storage</h2>
      <p className={TEXT}>
        We use one session cookie to keep you logged in, and your browser
        remembers that you have seen this privacy notice. We do not use
        advertising or tracking cookies.
      </p>

      <h2 className={HEADING}>Outside services</h2>
      <p className={TEXT}>
        Yoga pose information and images come from a public yoga pose API.
        Searching poses does not send them any of your personal information.
      </p>

      <h2 className={HEADING}>About this site</h2>
      <p className={TEXT}>
        This site is a student project for a web development course, built for
        Renew Yoga in Salem, MA. Accounts and bookings on it are for
        demonstration only.
      </p>

      <h2 className={HEADING}>Contact</h2>
      <p className={TEXT}>
        Questions about your information? Email{" "}
        <a
          href="mailto:robie.ma@northeastern.edu"
          className="text-light-primary underline"
        >
          robie.ma@northeastern.edu
        </a>
        .
      </p>
    </main>
  );
}
