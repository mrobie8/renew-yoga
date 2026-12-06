"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../components/Button";
import * as usersClient from "../account/client";
import type { NewUser } from "../account/client";
import { useAccountContext } from "../account/AccountContext";

const FIELD = "flex flex-col gap-[4px]";
const LABEL =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase text-light-on-surface-variant";
const INPUT_BASE =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";
const INPUT = `${INPUT_BASE} px-[16px]`;
const PASSWORD_INPUT = `${INPUT_BASE} pl-[16px] pr-[48px]`;

export default function RegisterPage() {
  const [user, setUser] = useState<NewUser>({
    username: "",
    password: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    role: "STUDENT",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signup = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const newUser = await usersClient.signup(user);
      setCurrentUser(newUser);
      router.push("/profile");
    } catch (err: any) {
      setError(
        err.response?.data?.message ??
          "Unable to create account. Please try again.",
      );
    }
  };

  return (
    <main className="bg-light-surface-container-low">
      <div className="max-w-[560px] mx-auto px-[32px] py-[64px]">
        <div className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[4px]">
            <h1 className="font-display text-[36px] leading-[44px]">
              Create an Account
            </h1>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              Sign up to book classes, save poses and leave reviews.
            </p>
          </div>

          <form onSubmit={signup} className="flex flex-col gap-[16px]">
            {/* Role */}
            <fieldset className="flex flex-col gap-[8px]">
              <legend className={`${LABEL} mb-[8px]`}>I am a</legend>
              <div className="flex gap-[24px]">
                <label className="flex items-center gap-[8px] font-body text-[15px] cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="STUDENT"
                    checked={user.role === "STUDENT"}
                    onChange={() => setUser({ ...user, role: "STUDENT" })}
                    className="accent-light-primary"
                  />
                  Student
                </label>
                <label className="flex items-center gap-[8px] font-body text-[15px] cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value="TEACHER"
                    checked={user.role === "TEACHER"}
                    onChange={() => setUser({ ...user, role: "TEACHER" })}
                    className="accent-light-primary"
                  />
                  Teacher
                </label>
              </div>
            </fieldset>

            {/* Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
              <div className={FIELD}>
                <label htmlFor="firstName" className={LABEL}>
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  placeholder="First name"
                  value={user.firstName}
                  onChange={(event) =>
                    setUser({ ...user, firstName: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
              <div className={FIELD}>
                <label htmlFor="lastName" className={LABEL}>
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  placeholder="Last name"
                  value={user.lastName}
                  onChange={(event) =>
                    setUser({ ...user, lastName: event.target.value })
                  }
                  className={INPUT}
                />
              </div>
            </div>

            <div className={FIELD}>
              <label htmlFor="username" className={LABEL}>
                Username
              </label>
              <input
                id="username"
                type="text"
                required
                autoComplete="username"
                placeholder="Choose a username (this can't be changed later)"
                value={user.username}
                onChange={(event) =>
                  setUser({ ...user, username: event.target.value })
                }
                className={INPUT}
              />
            </div>

            <div className={FIELD}>
              <label htmlFor="password" className={LABEL}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={user.password}
                  onChange={(event) =>
                    setUser({ ...user, password: event.target.value })
                  }
                  className={PASSWORD_INPUT}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-[8px] top-1/2 -translate-y-1/2 p-[8px] rounded-[6px] text-light-on-surface-variant hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
              </div>
            </div>

            <div className={FIELD}>
              <label htmlFor="email" className={LABEL}>
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                value={user.email}
                onChange={(event) =>
                  setUser({ ...user, email: event.target.value })
                }
                className={INPUT}
              />
            </div>

            <div className={FIELD}>
              <label htmlFor="phone" className={LABEL}>
                Phone (optional)
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="(978) 555-0123"
                value={user.phone}
                onChange={(event) =>
                  setUser({ ...user, phone: event.target.value })
                }
                className={INPUT}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="font-body text-[15px] leading-[24px] text-light-error"
              >
                {error}
              </p>
            )}

            <Button type="submit" variant="charcoal" className="w-full">
              Create Account
            </Button>
          </form>

          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-light-primary font-semibold underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
