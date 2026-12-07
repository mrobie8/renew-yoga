import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const QUICK_LINK = "hover:text-brand-lime transition-colors duration-150 ease-out";
const SMALL_LINK = "hover:text-brand-lime transition-colors duration-150 ease-out";
const SOCIAL =
  "w-[36px] h-[36px] rounded-full border border-dark-outline-variant flex items-center justify-center text-brand-lime hover:bg-brand-lime hover:text-surface-charcoal hover:border-brand-lime transition-colors duration-150 ease-out";

export default function Footer() {
  return (
    <footer className="bg-surface-charcoal text-on-surface-charcoal border-t border-dark-outline-variant">
      {/* Main: centered logo, contact and quick links */}
      <div className="max-w-[1152px] mx-auto px-[32px] pt-[48px] pb-[48px] flex flex-col items-center gap-[16px] text-center">
        <Link href="/" className="shrink-0">
          <Image src="/images/logo.png" alt="Renew Yoga" width={160} height={40} className="h-[32px] w-auto" />
        </Link>

        <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85">
          600 Loring Avenue, Vinnin Square, Salem, MA 01970
          <br />
          <a href="mailto:info@renewyoga.net" className="text-brand-lime hover:underline">
            info@renewyoga.net
          </a>
        </p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-[24px] gap-y-[8px] font-body text-[14px] leading-[20px] font-semibold text-on-surface-charcoal/90"
        >
          <Link href="/classes/schedule" className={QUICK_LINK}>Class Schedule</Link>
          <Link href="/classes/pricing" className={QUICK_LINK}>Pricing</Link>
          <Link href="/about/our-team" className={QUICK_LINK}>Meet Our Team</Link>
          <Link href="/search" className={QUICK_LINK}>Poses</Link>
          <Link href="/contact" className={QUICK_LINK}>Contact Us</Link>
        </nav>
      </div>

      {/* Bottom bar: copyright and small links on the left, social icons on the right */}
      <div className="border-t border-dark-outline-variant">
        <div className="max-w-[1152px] mx-auto px-[32px] py-[16px] flex flex-col sm:flex-row items-center justify-between gap-[12px]">
          <div className="flex flex-wrap justify-center items-center gap-x-[16px] gap-y-[4px] font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold text-dark-on-surface-variant">
            <span>© {new Date().getFullYear()} Renew Yoga</span>
            <Link href="/privacy" className={SMALL_LINK}>Privacy Policy</Link>
            <Link href="/project" className={SMALL_LINK}>About This Project</Link>
          </div>

          <div className="flex items-center gap-[8px]">
            <a
              href="https://www.facebook.com/RenewYogaa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Renew Yoga on Facebook"
              className={SOCIAL}
            >
              <FaFacebookF size={16} />
            </a>
            <a
              href="https://www.instagram.com/renewyoga__/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Renew Yoga on Instagram"
              className={SOCIAL}
            >
              <FaInstagram size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}