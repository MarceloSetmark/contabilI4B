"use client";

import { useEffect, useState } from "react";
import UsersController from "@/services/usersController";
import { User } from "@/types/User";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");

  // READ ALL
  useEffect(() => {
    UsersController.getAll().then(setUsers);
  }, []);

  // CREATE
  const handleAddUser = async () => {
    if (!name) return;
    const newUser = await UsersController.create({ name });
    setUsers((prev) => [...prev, newUser]);
    setName("");
  };

  // DELETE
  const handleDelete = async (id: number) => {
    await UsersController.delete(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div>
      <h1>Usuários</h1>

      <input
        type="text"
        placeholder="Nome do usuário"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleAddUser}>Adicionar</button>

      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name}
            <button onClick={() => handleDelete(u.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
