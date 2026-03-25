"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { toast } from "react-toastify";

import AuthFormWrapper from "@/components/AuthFormWrapper";
import SocialAuth from "@/components/SocialAuth";

type LoginFormData = {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe: boolean;
};

type LoginErrors = {
  email?: string;
  password?: string;
  captchaInput?: string;
};

const DEFAULT_CAPTCHA = "AbCdEf";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    captchaInput: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: LoginErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email tidak boleh kosong";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password tidak boleh kosong";
    }

    if (!formData.captchaInput.trim()) {
      newErrors.captchaInput = "Captcha belum diisi";
    } else if (formData.captchaInput !== DEFAULT_CAPTCHA) {
      newErrors.captchaInput = "Captcha salah";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Login Gagal!", {
        position: "top-right",
      });
      return;
    }

    toast.success("Login Berhasil!", {
      position: "top-right",
    });
    router.push("/home");
  };

  return (
    <AuthFormWrapper title="Login">
      <form onSubmit={handleSubmit} className="space-y-5 w-full">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`input-field ${errors.email ? "border-red-500" : ""}`}
            placeholder="Masukan email"
          />
          {errors.email && <p className="error-message">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`input-field ${errors.password ? "border-red-500" : ""}`}
            placeholder="Masukan password"
          />
          {errors.password && <p className="error-message">{errors.password}</p>}
          <div className="mt-2 flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-700">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="mr-2 h-4 w-4 rounded border-gray-300"
              />
              Ingat Saya
            </label>

            <Link
              href="/auth/forgot-password"
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Forgot Password?
            </Link>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">Captcha:</span>
            <span className="rounded bg-gray-100 px-3 py-1.5 font-mono text-lg font-bold text-gray-800">
              {DEFAULT_CAPTCHA}
            </span>
          </div>
          <input
            type="text"
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`input-field ${errors.captchaInput ? "border-red-500" : ""}`}
            placeholder="Masukan captcha"
          />
          {errors.captchaInput && (
            <p className="error-message">{errors.captchaInput}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700"
        >
          Sign In
        </button>

        <SocialAuth />

        <p className="text-center text-sm text-gray-600">
          Tidak punya akun?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Daftar
          </Link>
        </p>
      </form>
    </AuthFormWrapper>
  );
}
