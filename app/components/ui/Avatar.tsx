// app/components/ui/Avatar.tsx
import Image from "next/image";
import { cn } from "@/lib/utils";

type AvatarProps = {
  src?: string;
  alt?: string;
  size?: number;
  className?: string;
};

export default function Avatar({
  src,
  alt = "Avatar",
  size = 40,
  className,
}: AvatarProps) {
  return (
    <div
      className={cn(
        "rounded-full overflow-hidden bg-gray-200 flex items-center justify-center",
        className
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image src={src} alt={alt} width={size} height={size} />
      ) : (
        <span className="text-gray-500 text-sm">👤</span>
      )}
    </div>
  );
}