import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { KeyRound, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { errorMessage } from "../api/client";
import { Spinner } from "../components/Loader";
const schema = z
  .object({
    password: z.string().min(1, "Enter your current password"),
    newPassword: z.string().min(8, "Use at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((v) => v.newPassword === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
export default function SettingsPage() {
  const { changePassword } = useAuth();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });
  async function submit(values) {
    setBusy(true);
    try {
      await changePassword({
        password: values.password,
        newPassword: values.newPassword,
      });
      reset();
      toast("Password changed successfully");
    } catch (e) {
      toast(errorMessage(e), "error");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-1 text-xs font-bold uppercase tracking-[.17em] text-[#9368c4]">
          Your account
        </p>
        <h1 className="font-display text-3xl font-bold">Settings</h1>
        <p className="mt-1 text-sm text-[#8d7e9b]">Keep your account secure.</p>
      </div>
      <section className="card p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-2xl bg-[#f0e7fb] p-3 text-[#7544b3]">
            <KeyRound size={22} />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Change password</h2>
            <p className="text-sm text-[#9487a2]">
              Choose a strong password you have not used before.
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit(submit)} className="max-w-md space-y-4">
          {[
            ["password", "Current password"],
            ["newPassword", "New password"],
            ["confirmPassword", "Confirm new password"],
          ].map(([name, label]) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="mb-1.5 block text-sm font-bold text-[#4c3c60]"
              >
                {label}
              </label>
              <input
                id={name}
                type="password"
                autoComplete={
                  name === "password" ? "current-password" : "new-password"
                }
                {...register(name)}
                className="field text-sm"
                aria-invalid={Boolean(errors[name])}
              />
              {errors[name] && (
                <p className="mt-1 text-xs text-rose-600">
                  {errors[name].message}
                </p>
              )}
            </div>
          ))}
          <button
            disabled={busy}
            className="btn-primary flex items-center gap-2"
          >
            {busy ? (
              <Spinner label="Updating" />
            ) : (
              <>
                <ShieldCheck size={18} /> Update password
              </>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}
