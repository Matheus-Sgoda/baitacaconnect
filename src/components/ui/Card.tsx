'use client';

import React, { HTMLAttributes, forwardRef } from 'react';

// Função utilitária para combinar classes
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'sm' | 'default' | 'lg' | 'xl';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'default', children, ...props }, ref) => {
    // Base styles usando as cores da paleta Mata Atlântica
    const baseStyles = "rounded-lg border transition-all duration-200";
    
    // Variant styles com cores inline para garantir aplicação
    const getVariantStyle = (variant: string) => {
      switch (variant) {
        case 'default':
          return {
            borderColor: 'rgba(96, 108, 56, 0.2)', // secondary/20
            backgroundColor: '#FEFAE0', // background
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
          };
        case 'elevated':
          return {
            borderColor: 'rgba(96, 108, 56, 0.3)', // secondary/30
            backgroundColor: '#FEFAE0', // background
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
          };
        case 'outlined':
          return {
            borderColor: '#606C38', // secondary
            borderWidth: '2px',
            backgroundColor: '#FEFAE0' // background
          };
        case 'filled':
          return {
            borderColor: 'rgba(96, 108, 56, 0.2)', // secondary/20
            backgroundColor: 'rgba(96, 108, 56, 0.05)' // secondary/5
          };
        default:
          return {
            borderColor: 'rgba(96, 108, 56, 0.2)',
            backgroundColor: '#FEFAE0'
          };
      }
    };
    
    // Padding styles
    const paddingStyles = {
      none: "",
      sm: "p-3",
      default: "p-4",
      lg: "p-6",
      xl: "p-8",
    };

    return (
      <div
        className={cn(
          baseStyles,
          paddingStyles[padding],
          className
        )}
        style={{
          ...getVariantStyle(variant),
          ...((props as any).style || {})
        }}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

// Sub-componentes do Card
const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 pb-4", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("text-xl font-semibold leading-none tracking-tight", className)}
      style={{color: '#283618', ...((props as any).style || {})}} // primary color
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm", className)}
      style={{color: 'rgba(43, 43, 43, 0.7)', ...((props as any).style || {})}} // text-main/70
      {...props}
    />
  )
);
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div 
      ref={ref} 
      className={cn("", className)} 
      style={{color: '#2B2B2B', ...((props as any).style || {})}} // text-main
      {...props} 
    />
  )
);
CardContent.displayName = "CardContent";

const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center pt-4", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

export { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
};
