'use client';

import { useEffect, useState, ChangeEvent } from "react";
import Card from "@/app/components/ui/Card";
import Button from "@/app/components/ui/Button";
import Input from "@/app/components/ui/Input";
import Loader from "@/app/components/ui/Loader";
import AuthController from "@/services/authController";

interface UserProfile {
  id: number;
  first_name: string;
  last_name: string;
  phone_number: string;
  username: string;
  email: string;
  rule: string;
  birthdate: string;
  gender: string;
  photoUrl: string | null;
  active: boolean;
  deleted: boolean;
  resetToken: string | null;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<UserProfile>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userData = await AuthController.me();
        setUser(userData.data);
        setForm(userData.data); // inicializa o form
      } catch (error) {
        console.error("Erro ao buscar perfil:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !user) return;

    setUploading(true);

    try {
      const data = await AuthController.upload({ path_photo: selectedFile });
      alert("Foto enviada com sucesso!");
      setUser(prev => prev ? { ...prev, photoUrl: data.data.photoUrl } : null);
      setSelectedFile(null);
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || "Erro ao enviar a foto");
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      const updated = await AuthController.updateProfile(form);
      setUser(updated.data);
      setEditing(false);
      alert("Perfil atualizado com sucesso!");
    } catch (error: any) {
      console.error(error);
      alert(error.response?.data?.message || "Erro ao atualizar perfil");
    }
  };

  if (loading) return <Loader />;

  if (!user)
    return <p className="p-4 text-red-500">Não foi possível carregar os dados do perfil.</p>;

  return (
    <div>
      {/* Header */}
      <Card className="mb-4 h-32 flex flex-col justify-center items-start">
        <div className="flex justify-between w-full items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
            <p className="text-gray-600">Visualize e edite suas informações pessoais</p>
          </div>
          <Button onClick={() => setEditing(prev => !prev)}>
            {editing ? "Cancelar" : "Editar Perfil"}
          </Button>
        </div>
      </Card>

      {/* Grid de cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card da foto e upload */}
        <Card title="Foto do Perfil">
          <div className="flex flex-col items-center space-y-4">
            <img
              src={selectedFile ? URL.createObjectURL(selectedFile) : user.photoUrl || "/globe.svg"}
              alt="Foto do usuário"
              className="w-24 h-24 rounded-full object-cover border"
            />
            <h4 className="text-center">{user?.rule}</h4>

            <div className="flex space-x-2">
              <Button variant="secondary" onClick={() => document.getElementById("file-upload")?.click()}>
                Upload
              </Button>

              <input
                id="file-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              {selectedFile && (
                <>
                  <Button variant="primary" onClick={handleUpload} disabled={uploading}>
                    {uploading ? "Enviando..." : "Salvar"}
                  </Button>
                  <Button variant="secondary" onClick={() => setSelectedFile(null)} disabled={uploading}>
                    Cancelar
                  </Button>
                </>
              )}
            </div>
          </div>
        </Card>

        {/* Card de informações principais */}
        <Card title="Informações">
          <div className="space-y-3">
            <Input
              name="first_name"
              value={form.first_name || ""}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Primeiro Nome"
            />
            <Input
              name="last_name"
              value={form.last_name || ""}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Ultimo Nome"
            />
            <Input
              name="username"
              value={form.username || ""}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Username"
            />
            <Input
              name="email"
              value={form.email || ""}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Email"
            />
            <Input
              name="phone_number"
              value={form.phone_number || ""}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Telefone"
            />
            {editing && (
              <Button variant="primary" onClick={handleSave}>
                Salvar Alterações
              </Button>
            )}
          </div>
        </Card>

        {/* Card de informações adicionais */}
        <Card title="Detalhes">
          <div className="space-y-3">
            <Input
              value={user.birthdate}
              type="date"
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Data de Nascimento"
            />
            <Input
              value={user.gender === "M" ? "Masculino" : "Feminino"}
              readOnly={!editing}
              onChange={handleInputChange}
              placeholder="Gênero"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
