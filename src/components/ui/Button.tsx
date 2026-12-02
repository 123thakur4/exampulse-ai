import { ButtonHTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  fullWidth?: boolean;
}

export function Button({
  className,
  variant = 'primary',
  size = 'default',
  fullWidth = false,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    primary: "bg-gradient-to-r from-primary to-primary-container text-white shadow-sm hover:from-primary-container hover:to-primary",
    secondary: "bg-surface-container-high text-on-surface hover:bg-surface-container-highest",
    outline: "border border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-primary",
    ghost: "hover:bg-surface-container-low text-primary",
    glass: "bg-surface/80 backdrop-blur-md text-primary"
  };

  const sizes = {
    default: "h-12 px-6 rounded-xl",
    sm: "h-9 px-4 rounded-lg text-sm",
    lg: "h-[52px] px-8 rounded-xl text-lg",
    icon: "h-10 w-10 rounded-full"
  };

  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
