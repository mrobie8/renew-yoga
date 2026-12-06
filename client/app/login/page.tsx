"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../components/Button";
import * as usersClient from "../account/client";
import { useAccountContext } from "../account/AccountContext";

const FIELD = "flex flex-col gap-[4px]";
const LABEL =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase text-light-on-surface-variant";
const INPUT_BASE =
  "w-full rounded-[8px] border border-light-outline-variant bg-light-surface py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30";
const INPUT = `${INPUT_BASE} px-[16px]`;
const PASSWORD_INPUT = `${INPUT_BASE} pl-[16px] pr-[48px]`;

export default function LoginPage() {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { setCurrentUser } = useAccountContext();
  const router = useRouter();

  const signin = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const user = await usersClient.signin(credentials);
      setCurrentUser(user);
      router.push("/");
    } catch (err: any) {
      setError(
        err.response?.data?.message ?? "Unable to log in. Please try again.",
      );
    }
  };

  return (
    <main className="bg-light-surface-container-low">
      <div className="max-w-[440px] mx-auto px-[32px] py-[64px]">
        <div className="bg-light-surface rounded-[12px] border border-light-outline-variant p-[32px] flex flex-col gap-[24px]">
          <div className="flex flex-col gap-[4px]">
            <h1 className="font-display text-[36px] leading-[44px]">Log In</h1>
            <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
              Welcome back to Renew Yoga.
            </p>
          </div>

          <form onSubmit={signin} className="flex flex-col gap-[16px]">
            <div className={FIELD}>
              <label htmlFor="username" className={LABEL}>
                Username
              </label>
              <input
                id="username"
                type="text"
                required
                autoComplete="username"
                placeholder="Your username"
                value={credentials.username}
                onChange={(event) =>
                  setCredentials({
                    ...credentials,
                    username: event.target.value,
                  })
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
                  autoComplete="current-password"
                  placeholder="Your password"
                  value={credentials.password}
                  onChange={(event) =>
                    setCredentials({
                      ...credentials,
                      password: event.target.value,
                    })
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

            {error && (
              <p
                role="alert"
                className="font-body text-[15px] leading-[24px] text-light-error"
              >
                {error}
              </p>
            )}

            <Button type="submit" variant="charcoal" className="w-full">
              Log In
            </Button>
          </form>

          <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant">
            New to Renew?{" "}
            <Link
              href="/register"
              className="text-light-primary font-semibold underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
