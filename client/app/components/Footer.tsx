import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-surface-charcoal text-on-surface-charcoal border-t border-dark-outline-variant">
      <div className="max-w-[1152px] mx-auto px-[32px] py-[32px] flex flex-col md:flex-row items-center justify-between gap-[16px]">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Renew Yoga"
            width={160}
            height={40}
            className="h-[25px] w-auto"
          />
        </Link>
        <p className="font-body text-[15px] leading-[24px] text-on-surface-charcoal/85 text-center">
          600 Loring Avenue, Vinnin Square, Salem, MA 01970 •{" "}
          <a
            href="mailto:info@renewyoga.net"
            className="text-brand-lime hover:underline"
          >
            info@renewyoga.net
          </a>
        </p>
        <div className="flex items-center gap-[16px] font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold text-dark-on-surface-variant">
          <Link href="/privacy" className="hover:text-brand-lime">
            Privacy Policy
          </Link>
          <Link href="/project" className="hover:text-brand-lime">About This Project</Link>
          <span>© {new Date().getFullYear()} Renew Yoga</span>
          <a
            href="https://www.facebook.com/RenewYogaa/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Renew Yoga on Facebook"
            className="text-brand-lime hover:text-on-surface-charcoal transition-colors duration-150 ease-out"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="https://www.instagram.com/renewyoga__/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Renew Yoga on Instagram"
            className="text-brand-lime hover:text-on-surface-charcoal transition-colors duration-150 ease-out"
          >
            <FaInstagram size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
