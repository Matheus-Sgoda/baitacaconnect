'use client';

import React, { InputHTMLAttributes, forwardRef, useId } from 'react';

// Função utilitária para combinar classes
function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: 'default' | 'filled' | 'outline';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, helperText, variant = 'default', id, style, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id || generatedId;
    
    // Base styles usando as cores da paleta Mata Atlântica
    const baseStyles = "flex w-full rounded-md border text-sm transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50";
    
    // Variant styles com inline styles para garantir aplicação
    const getVariantStyle = (variant: string) => {
      const baseStyle = {
        backgroundColor: '#FEFAE0', // background
        color: '#2B2B2B', // text-main
        padding: '0.5rem 0.75rem',
        fontSize: '0.875rem',
      };

      switch (variant) {
        case 'default':
          return {
            ...baseStyle,
            border: '1px solid rgba(96, 108, 56, 0.3)', // secondary/30
          };
        case 'filled':
          return {
            ...baseStyle,
            backgroundColor: 'rgba(96, 108, 56, 0.1)', // secondary/10
            border: '1px solid transparent',
          };
        case 'outline':
          return {
            ...baseStyle,
            backgroundColor: 'transparent',
            border: '2px solid #606C38', // secondary
          };
        default:
          return {
            ...baseStyle,
            border: '1px solid rgba(96, 108, 56, 0.3)',
          };
      }
    };
    
    // Error styles
    const errorStyle = error 
      ? { border: '1px solid #ef4444' }
      : {};

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      e.target.style.borderColor = error ? '#ef4444' : '#283618'; // primary
      e.target.style.boxShadow = `0 0 0 2px ${error ? 'rgba(239, 68, 68, 0.2)' : 'rgba(40, 54, 24, 0.2)'}`;
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      const variantStyle = getVariantStyle(variant);
      e.target.style.border = variantStyle.border;
      e.target.style.boxShadow = 'none';
      props.onBlur?.(e);
    };

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={inputId}
            className="text-sm font-medium mb-2 block"
            style={{color: '#2B2B2B'}}
          >
            {label}
            {props.required && <span style={{color: '#ef4444'}} className="ml-1">*</span>}
          </label>
        )}
        
        <input
          type={type}
          className={cn(baseStyles, className)}
          style={{
            ...getVariantStyle(variant),
            ...errorStyle,
            ...style
          }}
          ref={ref}
          id={inputId}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        
        {error && (
          <p className="text-xs mt-1" style={{color: '#ef4444'}}>{error}</p>
        )}
        
        {helperText && !error && (
          <p className="text-xs mt-1" style={{color: 'rgba(43, 43, 43, 0.7)'}}>{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
