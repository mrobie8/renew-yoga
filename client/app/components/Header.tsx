"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import Button from "./Button";
import { useRouter } from "next/navigation";
import { useAccountContext } from "../account/AccountContext";
import * as usersClient from "../account/client";
import { IoPersonCircleSharp } from "react-icons/io5";

type NavLink = { href: string; label: string };
type NavItem = {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavLink[];
};

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { href: "/about/our-story", label: "Our Story" },
      { href: "/about/our-team", label: "Meet Our Team" },
      { href: "/about/studio-policies", label: "Studio Policies" },
    ],
  },
  {
    label: "Classes",
    children: [
      { href: "/classes/schedule", label: "Class Schedule" },
      { href: "/classes/descriptions", label: "Class Descriptions" },
      { href: "/classes/pricing", label: "Pricing" },
    ],
  },
  { label: "Poses", href: "/search" },
  // { label: "Events & Workshops", href: "/events" },
  // { label: "Retreat", href: "/retreat" },
  { label: "Contact Us", href: "/contact" },
  {
    label: "Gift Cards",
    href: "https://clients.mindbodyonline.com/classic/ws?studioid=888554&stype=42",
    external: true,
  },
];

const LINK =
  "font-body text-[15px] leading-[20px] tracking-[0.25px] font-semibold transition-colors duration-150 ease-out";
const ACTIVE = "text-light-primary";
const INACTIVE = "text-light-on-surface-variant hover:text-brand-lime";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const isGroupActive = (item: NavItem) =>
    item.children?.some((child) => isActive(child.href)) ?? false;
  const color = (active: boolean) => (active ? ACTIVE : INACTIVE);
  const { currentUser, setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signout = async () => {
    await usersClient.signout();
    setCurrentUser(null);
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1280px] mx-auto px-[16px] sm:px-[32px] py-[16px] flex items-center justify-between gap-[16px]">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/logo-icon.png"
            alt="Renew Yoga"
            width={40}
            height={40}
            className="h-[36px] w-auto sm:hidden"
          />
          <Image
            src="/images/logo.png"
            alt="Renew Yoga"
            width={216}
            height={40}
            className="hidden sm:block h-[40px] w-auto"
          />
        </Link>

        {/* Desktop nav */}
        <nav
          aria-label="Primary"
          className="hidden min-[1000px]:flex items-center gap-[20px]"
        >
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div key={item.label} className="relative group">
                <button
                  type="button"
                  className={`${LINK} ${color(isGroupActive(item))} flex items-center gap-[4px]`}
                >
                  {item.label}
                  <FiChevronDown size={14} aria-hidden="true" />
                </button>
                <div className="absolute left-0 top-full pt-[8px] hidden group-hover:block group-focus-within:block">
                  <div className="w-max bg-light-surface rounded-[8px] py-[8px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={(event) => event.currentTarget.blur()}
                        className={`block px-[16px] py-[8px] hover:bg-light-surface-container-low ${LINK} ${color(isActive(child.href))}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK} ${INACTIVE}`}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                className={`${LINK} ${color(isActive(item.href!))}`}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-[10px]">
          {currentUser ? (
            <>
              {currentUser.role === "TEACHER" && (
                <Link
                  href="/teach"
                  className={`hidden sm:inline ${LINK} ${color(isActive("/teach"))}`}
                >
                  Teach
                </Link>
              )}
              {currentUser.role === "STUDENT" && (
                <Link
                  href="/bookings"
                  className={`hidden sm:inline ${LINK} ${color(isActive("/bookings"))}`}
                >
                  My Bookings
                </Link>
              )}
              <Link
                href="/profile"
                aria-label="My profile"
                className="text-surface-charcoal hover:text-brand-lime transition-colors duration-150 ease-out"
              >
                <IoPersonCircleSharp size={36} />
              </Link>
              <div className="hidden sm:block">
                <Button variant="outline" onClick={signout}>
                  Log Out
                </Button>
              </div>
            </>
          ) : (
            <div className="hidden sm:block">
              <Button href="/login" variant="charcoal">
                Log In / Sign Up
              </Button>
            </div>
          )}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="min-[1000px]:hidden p-[10px] rounded-[8px] text-light-on-surface hover:bg-light-surface-container"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="min-[1000px]:hidden border-t border-light-outline-variant bg-light-surface"
        >
          <div className="max-w-[1280px] mx-auto px-[16px] sm:px-[32px] py-[8px] flex flex-col">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label} className="py-[8px]">
                  <span className={`${LINK} text-light-on-surface`}>
                    {item.label}
                  </span>
                  <div className="flex flex-col pl-[16px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMenuOpen(false)}
                        className={`py-[8px] ${LINK} ${color(isActive(child.href))}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`py-[12px] ${LINK} ${INACTIVE}`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  onClick={() => setMenuOpen(false)}
                  className={`py-[12px] ${LINK} ${color(isActive(item.href!))}`}
                >
                  {item.label}
                </Link>
              ),
            )}
            {/* Account section */}
            <div className="mt-[8px] pt-[16px] pb-[8px] border-t border-light-outline-variant flex flex-col gap-[4px]">
              {currentUser ? (
                <>
                  {currentUser.role === "TEACHER" && (
                    <Link
                      href="/teach"
                      onClick={() => setMenuOpen(false)}
                      className={`py-[12px] ${LINK} ${color(isActive("/teach"))}`}
                    >
                      Teach
                    </Link>
                  )}
                  {currentUser.role === "STUDENT" && (
                    <Link
                      href="/bookings"
                      onClick={() => setMenuOpen(false)}
                      className={`py-[12px] ${LINK} ${color(isActive("/bookings"))}`}
                    >
                      My Bookings
                    </Link>
                  )}
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className={`py-[12px] ${LINK} ${color(isActive("/profile"))}`}
                  >
                    My Profile
                  </Link>
                  <div className="pt-[8px]">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setMenuOpen(false);
                        signout();
                      }}
                    >
                      Log Out
                    </Button>
                  </div>
                </>
              ) : (
                <div className="pt-[8px]">
                  <Button href="/login" variant="charcoal" className="w-full">
                    Log In / Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
