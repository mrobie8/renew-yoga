import type { ReactNode } from "react";

type Props = {
  tone?: "light" | "mist" | "charcoal";
  id?: string;
  className?: string;
  children: ReactNode;
};

const TONES = {
  light: "bg-light-surface",
  mist: "bg-light-surface-container-low",
  charcoal: "mandala-fixed bg-surface-charcoal text-on-surface-charcoal",
};

export default function Section({
  tone = "light",
  id,
  className = "",
  children,
}: Props) {
  return (
    <section id={id} className={TONES[tone]}>
      <div className={`max-w-6xl mx-auto px-gutter-xl ${className}`}>
        {children}
      </div>
    </section>
  );
}
