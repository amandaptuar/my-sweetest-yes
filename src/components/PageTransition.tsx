import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageTransitionProps {
  children: ReactNode;
  isVisible: boolean;
  className?: string;
}

const PageTransition = ({ children, isVisible, className }: PageTransitionProps) => {
  return (
    <div
      className={cn(
        "transition-all duration-700 ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]",
        isVisible 
          ? "opacity-100 translate-y-0 scale-100" 
          : "opacity-0 translate-y-12 scale-90 pointer-events-none absolute",
        className
      )}
    >
      {children}
    </div>
  );
};

export default PageTransition;
