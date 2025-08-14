'use client';

import React, { ButtonHTMLAttributes, forwardRef } from 'react';

// Função utilitária para combinar classes
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'default' | 'lg' | 'xl' | 'icon';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'default', ...props }, ref) => {
    // Base styles
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
    
    // Variant styles usando as cores da paleta Mata Atlântica
    const variantStyles = {
      primary: "shadow-md hover:shadow-lg transition-all duration-200",
      secondary: "shadow-md hover:shadow-lg transition-all duration-200", 
      accent: "shadow-md hover:shadow-lg transition-all duration-200",
      outline: "border-2 bg-transparent hover:text-white transition-all duration-200",
      ghost: "hover:opacity-80 transition-all duration-200",
      destructive: "bg-red-500 text-white hover:bg-red-600 shadow-md hover:shadow-lg",
    };
    
    // Inline styles para garantir que as cores sejam aplicadas
    const getVariantStyle = (variant: string) => {
      switch (variant) {
        case 'primary':
          return {
            backgroundColor: '#283618', // Verde Escuro
            color: '#FEFAE0' // Bege/Areia
          };
        case 'secondary':
          return {
            backgroundColor: '#606C38', // Verde Oliva
            color: '#FEFAE0' // Bege/Areia
          };
        case 'accent':
          return {
            backgroundColor: '#BC6C25', // Laranja Queimado
            color: '#FEFAE0' // Bege/Areia
          };
        case 'outline':
          return {
            borderColor: '#606C38', // Verde Oliva
            backgroundColor: 'transparent',
            color: '#606C38' // Verde Oliva
          };
        case 'ghost':
          return {
            backgroundColor: 'transparent',
            color: '#2B2B2B' // Cinza Escuro
          };
        default:
          return {
            backgroundColor: '#283618',
            color: '#FEFAE0'
          };
      }
    };
    
    // Size styles
    const sizeStyles = {
      sm: "h-9 rounded-md px-3 text-xs",
      default: "h-10 px-4 py-2",
      lg: "h-11 rounded-md px-8 text-base",
      xl: "h-12 rounded-lg px-10 text-lg",
      icon: "h-10 w-10",
    };

    return (
      <button
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        style={{
          ...getVariantStyle(variant),
          ...((props as any).style || {})
        }}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
