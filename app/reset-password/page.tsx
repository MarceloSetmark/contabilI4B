"use client";
import React, { useState } from "react";
import AuthLayout, { InputField } from "../components/AuthLayout";
import RecurveController from "@/services/recurveController";
import { url } from "inspector";

export default function RecuverPage() {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {

      setLoading(true);
      // Obtém a query string da URL atual
      const queryString = window.location.search;

      // Cria um objeto URLSearchParams
      const params = new URLSearchParams(queryString);

      // Pega o valor do token
      const token = params.get('token');

      console.log(token);


      
      const res = await RecurveController.resetPassword({ password,token });
  
      if (password.length < 6) return setError("A palavra-passe deve ter pelo menos 6 caracteres.");
      
      if (!res.status) {
        return setError(res.message || "Ocorreu um erro ao tentar recuperar a senha.");
      }
  
      setSuccess("Conta criada com sucesso!");
      setLoading(false);
      setPassword("");
    } catch (err) {
      return setError("Ocorreu um erro ao tentar recuperar a senha.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Recuperar palavra - passe"
      subtitle="Vamos reuperar a palavra - passe"
      onSubmit={onSubmit}
      loading={loading}
      error={error}
      success={success}
    >
      <InputField
        id="password"
        label="Nova Palavra-passe"
        type="password"
        value={password}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
      />


      <InputField
        id="password"
        label="Nova Palavra-passe"
        type="password"
        value={password}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
      />

    </AuthLayout>
  );
}
