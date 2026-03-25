"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { toast } from "react-toastify";

import AuthFormWrapper from "@/components/AuthFormWrapper";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      toast.error("Email wajib diisi.");
      return;
    }

    toast.success("Link reset password sudah dikirim.");
    setEmail("");
  };

  return (
    <AuthFormWrapper
      title="Forgot Password"
      description="Masukkan email kamu untuk menerima link reset password."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="input-field"
            placeholder="Masukkan email"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Kirim Link Reset
        </button>

        <p className="text-center text-sm text-slate-600">
          Kembali ke{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-blue-600 transition hover:text-blue-800"
          >
            halaman login
          </Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}
