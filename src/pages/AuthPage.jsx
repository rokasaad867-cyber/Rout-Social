import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowRight,
  LockKeyhole,
  MessageCircle,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { errorMessage } from "../api/client";
import { Spinner } from "../components/Loader";
const loginSchema = z.object({
  email: z.string().trim().min(1, "Enter your email or username"),
  password: z.string().min(1, "Password is required"),
});
const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name"),
    username: z.string().trim().min(3, "Use at least 3 characters"),
    email: z.email("Enter a valid email"),
    dateOfBirth: z.string().min(1, "Choose your date of birth"),
    gender: z.enum(["male", "female"]),
    password: z.string().min(8, "Use at least 8 characters"),
    rePassword: z.string(),
  })
  .refine((v) => v.password === v.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });
function Field({ label, name, register, error, type = "text", ...props }) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-bold text-[#4c3c60]"
      >
        {label}
      </label>
      <input
        id={name}
        type={type}
        {...register(name)}
        {...props}
        className="field text-sm"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1 text-xs text-rose-600">
          {error.message}
        </p>
      )}
    </div>
  );
}
export default function AuthPage({ mode }) {
  const { token, signin, signup } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);
  const registering = mode === "register";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registering ? signupSchema : loginSchema),
    defaultValues: registering ? { gender: "female" } : {},
  });
  if (token) return <Navigate to="/" replace />;
  async function submit(values) {
    setBusy(true);
    setServerError("");
    try {
      if (registering) await signup(values);
      else await signin(values);
      navigate("/", { replace: true });
    } catch (error) {
      setServerError(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-[45%_55%]">
      <div className="relative hidden overflow-hidden bg-[#39205f] p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-25 -top-25 h-90 w-90 rounded-full bg-[#7443aa] opacity-50 blur-3xl" />
        <div className="absolute -bottom-35 -left-20 h-100 w-100 rounded-full bg-[#8e62c6] opacity-30 blur-3xl" />
        <div className="relative z-10 flex items-center gap-3 font-display text-2xl font-extrabold">
          <span className="rounded-2xl bg-white/15 p-2.5">
            <MessageCircle fill="currentColor" size={25} />
          </span>
          socialconnect.
        </div>
        <div className="relative z-10 max-w-xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
            <Sparkles size={16} /> Your space to connect
          </span>
          <h1 className="font-display text-5xl font-bold leading-tight xl:text-6xl">
            Every story starts with a connection
            <span className="text-[#d1b4f7]">.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-[#e2d5ef]">
            A warm place to share moments, exchange ideas, and stay close to the
            people who matter.
          </p>
          <div className="mt-12 flex items-center gap-4 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur">
            <div className="rounded-2xl bg-white/15 p-3">
              <UsersRound size={25} />
            </div>
            <div>
              <p className="font-display text-lg font-bold">Come as you are</p>
              <p className="text-sm text-[#e2d5ef]">
                Your community is one conversation away.
              </p>
            </div>
          </div>
        </div>
        <p className="relative z-10 text-sm text-[#c9b6da]">
          © 2026 Social Connect · Created by Reham Mostafa Ragheb
        </p>
      </div>
      <div className="flex min-h-screen items-center justify-center px-5 py-9 sm:px-10">
        <div className="w-full max-w-md">
          <Link
            to="/login"
            className="mb-10 flex items-center gap-2 font-display text-xl font-extrabold text-[#3b245b] lg:hidden"
          >
            <MessageCircle className="text-[#7741b4]" />
            socialconnect.
          </Link>
          <div className="mb-8">
            <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#eee5fa] text-[#6d3aac]">
              <LockKeyhole size={24} />
            </div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[.18em] text-[#8c61bb]">
              {registering ? "Join the community" : "Welcome back"}
            </p>
            <h2 className="font-display text-4xl font-bold tracking-tight text-[#2f1b49]">
              {registering ? "Create your account" : "Sign in to connect"}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#8b7e99]">
              {registering
                ? "Your next conversation starts here."
                : "Pick up right where you left off."}
            </p>
          </div>
          <form
            onSubmit={handleSubmit(submit)}
            className="space-y-4"
            noValidate
          >
            {registering && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  name="name"
                  register={register}
                  error={errors.name}
                  autoComplete="name"
                  placeholder="Your full name"
                />
                <Field
                  label="Username"
                  name="username"
                  register={register}
                  error={errors.username}
                  autoComplete="username"
                  placeholder="Your username"
                />
              </div>
            )}
            <Field
              label={registering ? "Email address" : "Email or username"}
              name="email"
              type={registering ? "email" : "text"}
              register={register}
              error={errors.email}
              autoComplete="username"
              placeholder={
                registering ? "you@example.com" : "you@example.com or username"
              }
            />
            {registering && (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Date of birth"
                  name="dateOfBirth"
                  type="date"
                  register={register}
                  error={errors.dateOfBirth}
                />
                <div>
                  <label
                    htmlFor="gender"
                    className="mb-1.5 block text-sm font-bold text-[#4c3c60]"
                  >
                    Gender
                  </label>
                  <select
                    id="gender"
                    {...register("gender")}
                    className="field text-sm"
                  >
                    <option value="female">Female</option>
                    <option value="male">Male</option>
                  </select>
                </div>
              </div>
            )}
            <Field
              label="Password"
              name="password"
              type="password"
              register={register}
              error={errors.password}
              autoComplete={registering ? "new-password" : "current-password"}
              placeholder="Enter your password"
            />
            {registering && (
              <Field
                label="Confirm password"
                name="rePassword"
                type="password"
                register={register}
                error={errors.rePassword}
                autoComplete="new-password"
                placeholder="Repeat your password"
              />
            )}
            {serverError && (
              <p
                role="alert"
                className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700"
              >
                {serverError}
              </p>
            )}
            <button
              disabled={busy}
              className="btn-primary mt-2 flex w-full items-center justify-center gap-2 py-3.5"
            >
              {busy ? (
                <Spinner label="Please wait" />
              ) : (
                <>
                  {registering ? "Create account" : "Sign in"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>
          <p className="mt-7 text-center text-sm text-[#80728f]">
            {registering
              ? "Already have an account?"
              : "New to Social Connect?"}{" "}
            <Link
              className="font-bold text-[#6935ad] hover:underline"
              to={registering ? "/login" : "/register"}
            >
              {registering ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
