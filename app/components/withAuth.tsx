// components/withAuth.tsx
import { useEffect } from "react";
import { useRouter } from "next/router";

export function withAuth(Component: any) {
  return function AuthenticatedComponent(props: any) {
    const router = useRouter();

    useEffect(() => {
      const token = localStorage.getItem("auth-token");
      if (!token) {
        router.push("/login");
      }
    }, [router]);

    return <Component {...props} />;
  };
}
