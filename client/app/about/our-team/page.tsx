"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import * as usersClient from "../../account/client";
import type { User } from "../../account/client";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";

export default function OurTeamPage() {
  const [teachers, setTeachers] = useState<User[]>([]);

  useEffect(() => {
    usersClient
      .findTeachers()
      .then((foundTeachers) => setTeachers(foundTeachers));
  }, []);

  return (
    <main>
      {/* Title band */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[8px]">
          <span className={`${EYEBROW} text-brand-lime`}>Our Instructors</span>
          <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] md:text-[56px] md:leading-[64px] md:tracking-[-0.5px]">
            Meet Our Team
          </h1>
        </div>
      </section>

      {/* Team grid */}
      <section className="bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px]">
          {teachers.length === 0 && <p className={BODY}>Loading our team…</p>}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[32px]">
            {teachers.map((teacher) => {
              const name = `${teacher.firstName} ${teacher.lastName}`;
              const preview = teacher.bio?.[0];

              return (
                <Link
                  key={teacher._id}
                  href={`/profile/${teacher._id}`}
                  className="group bg-light-surface rounded-[12px] border border-light-outline-variant overflow-hidden flex flex-col transition-shadow duration-[250ms] ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <div className="aspect-square w-full overflow-hidden bg-light-surface-container">
                    {teacher.image && (
                      <Image
                        src={teacher.image}
                        alt={name}
                        width={600}
                        height={600}
                        className="w-full h-full object-cover object-top transition-transform duration-[250ms] ease-out group-hover:scale-[1.02]"
                      />
                    )}
                  </div>

                  <div className="p-[24px] flex flex-col gap-[16px] flex-1">
                    <div className="flex flex-col gap-[4px]">
                      <span className={`${EYEBROW} text-light-primary`}>
                        {teacher.title}
                      </span>
                      <h2 className="font-display text-[28px] leading-[36px]">
                        {name}
                      </h2>
                    </div>

                    {preview && (
                      <p className={`${BODY} line-clamp-3`}>{preview}</p>
                    )}

                    <span className="mt-auto inline-flex items-center gap-[4px] font-body text-[14px] leading-[20px] tracking-[0.25px] font-semibold text-light-primary group-hover:underline">
                      {preview ? "Read full bio" : "View profile"}
                      <FiArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-[250ms] ease-out group-hover:translate-x-[4px]"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
