"use client";
import React, { useState } from "react";
import AuthLayout, { InputField } from "../components/AuthLayout";
import RecurveController from "@/services/recurveController";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    
    try {

      setLoading(true);
      
      const res = await RecurveController.forgotPassword({ email });
  
      if (!email) return setError("Digite um e-mail válido.");
      
      if (!res.status) {
        return setError(res.message || "Ocorreu um erro ao tentar recuperar a senha.");
      }
  
      setSuccess("Enviamos um link de recuperação para seu e-mail.");
      setLoading(false);
      setEmail("");
    } catch (err) {
      return setError("Ocorreu um erro ao tentar recuperar a senha.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Recuperar senha"
      subtitle="Informe o seu e-mail para receber instruções."
      onSubmit={onSubmit}
      loading={loading}
      error={error}
      success={success}
    >
      <InputField
        id="email"
        label="E-mail"
        type="email"
        value={email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
      />
    </AuthLayout>
  );
}
