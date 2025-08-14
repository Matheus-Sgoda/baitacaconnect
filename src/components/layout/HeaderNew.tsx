'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 w-full"
      style={{
        backgroundColor: '#283618',
        height: '64px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        margin: 0,
        padding: 0
      }}
    >
      <div className="w-full max-w-none mx-0 px-6 h-full">
        <div className="flex items-center justify-between h-full w-full">
          
          {/* Logo - À esquerda */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="text-xl font-bold hover:opacity-90 transition-opacity duration-200"
              style={{
                color: '#FEFAE0',
                textDecoration: 'none'
              }}
              onClick={closeMobileMenu}
            >
              Baitaca Connect
            </Link>
          </div>

          {/* Barra de Pesquisa - Centro (Desktop) */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-5 w-5" 
                  style={{color: 'rgba(43, 43, 43, 0.5)'}}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Pesquisar trilhas, locais..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border-none focus:outline-none focus:ring-2 transition-all duration-200"
                style={{
                  backgroundColor: '#FEFAE0',
                  color: '#2B2B2B',
                  borderRadius: '8px'
                }}
                onFocus={(e) => {
                  e.target.style.boxShadow = '0 0 0 2px rgba(188, 108, 37, 0.3)';
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Navegação Desktop - À direita */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Links de navegação */}
            <nav className="flex items-center space-x-4">
              <Link
                href="/trilhas"
                className="font-medium hover:opacity-80 transition-all duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px',
                  borderRadius: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                Trilhas
              </Link>
              <Link
                href="/sobre-o-parque"
                className="font-medium hover:opacity-80 transition-all duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px',
                  borderRadius: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                Sobre o Parque
              </Link>
              <Link
                href="/duvidas"
                className="font-medium hover:opacity-80 transition-all duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px',
                  borderRadius: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                Dúvidas
              </Link>
            </nav>
            
            {/* Botão Login */}
            <div className="ml-4">
              <Link href="/login">
                <Button 
                  variant="accent" 
                  size="sm"
                  style={{
                    backgroundColor: '#BC6C25',
                    color: '#FEFAE0',
                    padding: '9px 18px',
                    fontSize: '14px',
                    borderRadius: '8px',
                    fontWeight: '500',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#A85A1F';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#BC6C25';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Menu Hambúrguer - Mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 focus:outline-none transition-colors duration-200"
              style={{
                color: '#FEFAE0',
                backgroundColor: 'transparent',
                border: 'none',
                borderRadius: '4px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
              aria-label="Abrir menu de navegação"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden"
          style={{
            backgroundColor: '#283618',
            borderTop: '1px solid rgba(254, 250, 224, 0.1)',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}
        >
          <div className="px-6 py-4 space-y-4">
            
            {/* Barra de Pesquisa - Mobile */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-4 w-4" 
                  style={{color: 'rgba(43, 43, 43, 0.5)'}}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Pesquisar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border-none focus:outline-none"
                style={{
                  backgroundColor: '#FEFAE0',
                  color: '#2B2B2B',
                  borderRadius: '8px'
                }}
              />
            </div>

            {/* Links Mobile */}
            <div className="space-y-2">
              <Link
                href="/trilhas"
                className="block font-medium transition-colors duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                onClick={closeMobileMenu}
              >
                Trilhas
              </Link>
              <Link
                href="/sobre-o-parque"
                className="block font-medium transition-colors duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                onClick={closeMobileMenu}
              >
                Sobre o Parque
              </Link>
              <Link
                href="/duvidas"
                className="block font-medium transition-colors duration-200"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  display: 'block'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(254, 250, 224, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
                onClick={closeMobileMenu}
              >
                Dúvidas
              </Link>
            </div>
            
            {/* Botão Login - Mobile */}
            <div className="pt-3 border-t border-opacity-20" style={{borderColor: '#FEFAE0'}}>
              <Link href="/login" onClick={closeMobileMenu} className="block">
                <Button 
                  variant="accent" 
                  size="sm" 
                  className="w-full"
                  style={{
                    backgroundColor: '#BC6C25',
                    color: '#FEFAE0',
                    padding: '12px 20px',
                    fontSize: '15px',
                    borderRadius: '8px',
                    fontWeight: '500',
                    border: 'none'
                  }}
                >
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
