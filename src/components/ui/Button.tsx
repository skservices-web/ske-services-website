import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className,
}: ButtonProps) {
  const styles = cn(
    "inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-all duration-300",
    variant === "primary" &&
      "bg-blue-700 text-white hover:bg-blue-800",
    variant === "outline" &&
      "border border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white",
    className
  );

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return <button className={styles}>{children}</button>;
}