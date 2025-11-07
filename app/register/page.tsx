"use client";
import React, { useState } from "react";
import AuthLayout, { InputField, PasswordField } from "../components/AuthLayout";
import Radio from "../components/ui/Radio";
import AuthController from "@/services/authController";
import { useRouter } from "next/navigation";
import { Register } from "@/types/Register";
export default function RegisterPage() {
  const [ form, setForm] = useState<Register>({
    first_name:"",
    last_name:"",
    phone_number:"",
    username:"",
    email:"",
    password:"",
    birthdate:"1999-01-01",
    gender:"",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.first_name) return setError("Digite seu primero nome.");
    if (!form.last_name) return setError("Digite seu ultimo nome.");
    if (!form.email) return setError("Digite um e-mail válido.");
    if (form.password.length < 6)
      return setError("A palavra-passe deve ter pelo menos 6 caracteres.");
    
    try {
      
      const res = await AuthController.register(form);

      if (!res.status) {
        return setError(res.message || "Ocorreu um erro ao efetuar o login.");
      }
      // guardar token e dados do user no localStorage
      localStorage.setItem("token", res.token || "");
      localStorage.setItem("user", JSON.stringify(res.data));

      setSuccess("Login efetuado com sucesso!");
      //reload page dasboard
      window.location.href = "/dashboard"; // usar window.location.href para recarregar a página

    } catch (err) {
      return setError("Ocorreu um erro ao efetuar o login.");
    } finally {
      setLoading(false);
    }
    
    setLoading(true);
    setTimeout(() => {
      setSuccess("Conta criada com sucesso!");
      setLoading(false);
    }, 900);
  }

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Junte-se a nós e comece agora."
      onSubmit={onSubmit}
      loading={loading}
      error={error}
      success={success}
      
    >
      <div className="flex gap-4">
        <InputField
          id="first_name"
          label="Primero Nome"
          value={form.first_name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,first_name:e.target.value})}
        />
        <InputField
          id="last_name"
          label="Ultimo Nome"
          value={form.last_name}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,last_name:e.target.value})}
        />
      </div> 
      <InputField
        id="email"
        label="E-mail"
        type="email"
        value={form.email}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,email:e.target.value})}
      />
      <div className="flex gap-4">
        <InputField
          id="phone_number"
          label="Telefone"
          value={form.phone_number}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,phone_number:e.target.value})}
        />
        <InputField
          id="username"
          label="Username"
          value={form.username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,username:e.target.value})}
        />
      </div>
      <div className="flex gap-4">
        <InputField
          id="birthdate"
          label="Data de Nascimento"
          type="date"
          value={form.birthdate}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,birthdate:e.target.value})}
        />
        <PasswordField
          id="password"
          label="Palavra-passe"
          value={form.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setForm({...form,password:e.target.value})}
          showPassword={showPassword}
          toggleShow={() => setShowPassword((s) => !s)}
        />
      </div>
      <div className="flex gap-4">
        <Radio id="M" name="gender" value="M" label="Masculino" onChange={(e)=>setForm({...form,gender:e.target.value})} />
        <Radio id="F" name="gender" value="F" label="Femenino"  onChange={(e)=>setForm({...form,gender:e.target.value})} />
      </div> 
    </AuthLayout>
  );
}
