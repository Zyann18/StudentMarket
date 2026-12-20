import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 min-h-[40px]",
  {
    variants: {
      variant: {
        default: "bg-[#D95D13] text-white hover:bg-[#C24F0E]",
        outline:
          "border border-[#E0D6CE] bg-white text-[#252525] hover:bg-[#FFF0E5] hover:text-[#C24F0E]",
        secondary: "bg-[#FFF0E5] text-[#C24F0E] hover:bg-[#FFE3CF]",
        ghost: "text-[#252525] hover:bg-[#FFF0E5] hover:text-[#C24F0E]",
        destructive: "bg-[#D94A4A] text-white hover:bg-[#C23E3E]",
      },
      size: {
        default: "px-4 py-2",
        sm: "min-h-[34px] px-3 py-1.5 text-xs",
        lg: "min-h-[46px] px-6 py-2.5 text-base",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Button.displayName = "Button";
