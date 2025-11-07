'use client';
import { Menu, LogOut } from "lucide-react";
import Image from "next/image";
import NotificationDropdown from "./NotificationDropdown";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeaderProps {
  toggleSidebar: () => void;
}
interface User{
  id: number;
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  username?: string;
  email?: string;
  rule?: string;
  birthdate?: string;
  gender?: string;
  photoUrl?: string;
  active?: boolean;
  deleted?: boolean;
}

export default function Header({ toggleSidebar }: HeaderProps) {
  const router = useRouter();
  const [user,setUser] = useState<User | null>();

  useEffect(() => {
    const me = localStorage.getItem('user');
    if (me) {
      setUser(JSON.parse(me));
      console.log(me);
      
    }
  }, []);

  // logout function
  const logout = () => {
    // remove token and user from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/auth");
  };

  return (
    <header className="flex items-center justify-between px-6 py-2 shadow-md bg-slate-900/90 text-white">
      <button onClick={toggleSidebar} className="md:hidden p-2 rounded hover:bg-slate-800/90">
        <Menu className="w-6 h-6" />
      </button>
      <div className="text-xl font-bold">BioStar</div>

      <div className="flex items-center space-x-4">
        <NotificationDropdown />
        <Link href="/me">
          <div className="flex items-center space-x-2">
            <Image
              src={ user?.photoUrl || "/globe.svg"}
              alt="Avatar"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full"
            />
            <span className="text-white font-medium">{user?.first_name}</span>
          </div>
        </Link>
        <button className="p-2 rounded-full hover:bg-slate-800/90" onClick={logout}>
          <LogOut className="w-6 h-6 text-white" />
        </button>
      </div>
    </header>
  );
}