"use client";
import React, { useState } from "react";
import AuthLayout, { InputField, PasswordField } from "./components/AuthLayout";
import { useRouter } from "next/navigation";
import AuthController from "@/services/authController";


export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!email) return setError("Digite um e-mail válido.");
    if (!password) return setError("Digite sua palavra-passe.");

    setLoading(true);
    
    try {
      
      const res = await AuthController.auth({ email, password });

      if (!res.status) {
        return setError(res.message || "Ocorreu um erro ao efetuar o login.");
      }
      // guardar token e dados do user no localStorage
      localStorage.setItem("token", res.token || "");
      localStorage.setItem("user", JSON.stringify(res.data));
      //reload page dasboard
      window.location.href = "/dashboard"; // usar window.location.href para recarregar a página
      setSuccess("Login efetuado com sucesso!");

    } catch (err) {
      return setError("Ocorreu um erro ao efetuar o login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Entrar"
      subtitle="Bem-vindo de volta! Acesse a sua conta."
      onSubmit={onSubmit}
      loading={loading}
      error={error}
      success={success}
    >
      <InputField
        id="email"
        label="E-mail ou nome de usuário"
        type="text"
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
        placeholder="voce@exemplo.com"
      />
      <PasswordField
        id="password"
        label="Palavra-passe"
        value={password}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
        showPassword={showPassword}
        toggleShow={() => setShowPassword((s) => !s)}
      />
      <div className="flex items-center justify-between">
        
        <a
          href="/register"
          className="text-sm text-slate-700 hover:underline"
        >
          Cadastra-se
        </a>
        <a
          href="/forgot-password"
          className="text-sm text-slate-700 hover:underline"
        >
          Esqueci a palavra-passe
        </a>
      </div>
    </AuthLayout>
  );
}
