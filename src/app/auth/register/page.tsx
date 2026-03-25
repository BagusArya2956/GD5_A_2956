"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import AuthFormWrapper from "@/components/AuthFormWrapper";
import SocialAuth from "@/components/SocialAuth";

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
  captcha: string;
};

const DEFAULT_CAPTCHA = "AbCdEf";

export default function RegisterPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    defaultValues: {
      username: "",
      email: "",
      nomorTelp: "",
      password: "",
      confirmPassword: "",
      captcha: "",
    },
  });

  const emailField = register("email", {
    required: "Email wajib diisi.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Format email tidak valid.",
    },
  });

  const nomorTelpField = register("nomorTelp", {
    required: "Nomor telepon wajib diisi.",
    pattern: {
      value: /^[0-9]+$/,
      message: "Nomor telepon hanya boleh angka.",
    },
  });

  const onSubmit = () => {
    toast.success("Register Berhasil!", {
      position: "top-right",
    });
    reset();
    router.push("/auth/login");
  };

  return (
    <AuthFormWrapper
      title="Register"
      description="Lengkapi form berikut untuk membuat akun baru."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="text-sm font-medium text-slate-700"
          >
            Username
          </label>
          <input
            id="username"
            {...register("username", {
              required: "Username wajib diisi.",
            })}
            className="input-field"
            placeholder="Masukkan username"
          />
          {errors.username && (
            <p className="error-message">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...emailField}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              emailField.onChange(event);
            }}
            className="input-field"
            placeholder="Masukkan email"
          />
          {errors.email && <p className="error-message">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="nomorTelp"
            className="text-sm font-medium text-slate-700"
          >
            Nomor Telepon
          </label>
          <input
            id="nomorTelp"
            type="tel"
            {...nomorTelpField}
            onChange={(event) => {
              event.target.value = event.target.value.replace(/\D/g, "");
              nomorTelpField.onChange(event);
            }}
            className="input-field"
            placeholder="Masukkan nomor telepon"
          />
          {errors.nomorTelp && (
            <p className="error-message">{errors.nomorTelp.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-sm font-medium text-slate-700"
          >
            Password
          </label>
          {errors.password && (
            <p className="error-message">{errors.password.message}</p>
          )}
          <input
            id="password"
            type="password"
            {...register("password", {
              required: "Password wajib diisi.",
            })}
            className="input-field"
            placeholder="Masukkan password"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="confirmPassword"
            className="text-sm font-medium text-slate-700"
          >
            Konfirmasi Password
          </label>
          {errors.confirmPassword && (
            <p className="error-message">{errors.confirmPassword.message}</p>
          )}
          <input
            id="confirmPassword"
            type="password"
            {...register("confirmPassword", {
              required: "Konfirmasi password wajib diisi.",
              validate: (value) =>
                value === getValues("password") ||
                "Konfirmasi password tidak cocok.",
            })}
            className="input-field"
            placeholder="Masukkan ulang password"
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700">Captcha:</span>
            <span className="rounded-lg bg-slate-100 px-3 py-2 font-mono text-base font-bold text-slate-900">
              {DEFAULT_CAPTCHA}
            </span>
          </div>
          <input
            type="text"
            {...register("captcha", {
              required: "Captcha wajib diisi.",
              validate: (value) => value === DEFAULT_CAPTCHA || "Captcha salah.",
            })}
            className="input-field"
            placeholder="Masukkan captcha"
          />
          {errors.captcha && (
            <p className="error-message">{errors.captcha.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Register
        </button>

        <SocialAuth />

        <p className="text-center text-sm text-slate-600">
          Sudah punya akun?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}
