import { Eye, EyeClosed, Lock } from "lucide-react";
import React from "react";

export default function AuthLayout({
  title,
  subtitle,
  onSubmit,
  children,
  loading,
  error,
  success,
}: {
  title: string;
  subtitle: string;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
  loading?: boolean;
  error?: string | null;
  success?: string | null;
}) {
  return (
    <main className="min-h-screen overflow-x-auto bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      {/* logo e topo */}
      <div className="absolute top-6 left-6">
        <a href="/">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
            Sender
          </h2>
        </a>
      </div>

      <section className="w-full max-w-md">
        <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 md:p-8">
          <header className="mb-6 text-center">
            <div className="mx-auto mb-3 h-12 w-12 rounded-2xl bg-slate-900/90 flex items-center justify-center shadow">
              <span className="text-white text-xl font-bold"><Lock/></span>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
          </header>

          <form onSubmit={onSubmit} className="space-y-4">
            {children}

            {error && (
              <p className="text-sm bg-red-50 border border-red-200 text-red-700 rounded-xl px-3 py-2">
                {error}
              </p>
            )}
            {success && (
              <p className="text-sm bg-green-50 border border-green-200 text-green-700 rounded-xl px-3 py-2">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-slate-900 text-white py-2.5 font-medium shadow hover:opacity-95 disabled:opacity-70 transition"
            >
              {loading ? "Aguarde…" : title}
            </button>
          </form>
        </div>
      </section>
    </main>

  );
}

/* Tipagem para InputField */
interface InputFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
}: InputFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200 transition outline-none"
      />
    </div>
  );
}

/* Tipagem para PasswordField */
interface PasswordFieldProps {
  id: string;
  label: string;
  value: string;
  showPassword: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  toggleShow: () => void;
}

export function PasswordField({
  id,
  label,
  value,
  onChange,
  showPassword,
  toggleShow,
}: PasswordFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="mt-1 relative">
        <input
          id={id}
          type={showPassword ? "text" : "password"}
          placeholder="••••••••"
          value={value}
          onChange={onChange}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 pr-12 text-slate-900 placeholder-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-200 transition outline-none"
        />
        <button
          type="button"
          onClick={toggleShow}
          className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-slate-700"
        >
          {showPassword ? <EyeClosed/> : <Eye/>}
        </button>
      </div>
    </div>
  );
}