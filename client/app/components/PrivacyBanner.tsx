"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Button from "./Button";

const STORAGE_KEY = "renew-yoga-privacy-accepted";

export default function PrivacyBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) !== "true") {
      setShow(true);
    }
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Privacy notice"
      className="fixed bottom-0 inset-x-0 z-40 bg-surface-charcoal text-on-surface-charcoal border-t border-dark-outline-variant"
    >
      <div className="max-w-[1152px] mx-auto px-[32px] py-[16px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px]">
        <p className="font-body text-[15px] leading-[24px]">
          We use a cookie to keep you logged in and only store the information
          you give us. Read our{" "}
          <Link href="/privacy" className="text-brand-lime underline">
            Privacy Policy
          </Link>
          .
        </p>
        <Button onClick={accept}>Got it</Button>
      </div>
    </div>
  );
}
