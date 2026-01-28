import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-gradient-to-r from-secondary-cyan to-secondary-teal text-white hover:shadow-lg hover:scale-[1.02] focus:ring-primary-500",
        secondary: "bg-white text-text-primary border-2 border-gray-200 hover:border-primary-300 hover:bg-primary-50",
        ghost: "text-text-secondary hover:text-text-primary hover:bg-primary-50",
        disabled: "bg-gray-200 text-gray-400 cursor-not-allowed"
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-base",
        lg: "h-14 px-8 text-lg",
        full: "h-12 w-full px-6 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export default function Button({ 
  className = '', 
  variant, 
  size, 
  children, 
  disabled,
  ...props 
}: ButtonProps) {
  const finalVariant = disabled ? 'disabled' : variant;
  
  return (
    <button
      className={buttonVariants({ variant: finalVariant, size, className })}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}