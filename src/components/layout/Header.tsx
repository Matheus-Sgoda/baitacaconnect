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
      <div 
        className="w-full max-w-none mx-0 h-full"
        style={{
          paddingLeft: '32px',
          paddingRight: '32px'
        }}
      >
        <div 
          className="flex items-center justify-between h-full w-full"
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          
          {/* Logo - À esquerda */}
          <div 
            className="flex-shrink-0"
            style={{
              marginLeft: '16px',
              flexShrink: 0
            }}
          >
            <Link 
              href="/" 
              className="text-xl font-bold hover:opacity-90 transition-opacity duration-200"
              style={{
                color: '#FEFAE0',
                textDecoration: 'none',
                fontSize: '1.25rem',
                fontWeight: 'bold'
              }}
              onClick={closeMobileMenu}
            >
              Baitaca Connect
            </Link>
          </div>

          {/* Barra de Pesquisa - Centro (Desktop) */}
          <div 
            className="hidden md:flex flex-1 justify-center"
            style={{
              display: 'flex',
              flex: '1',
              justifyContent: 'center',
              marginLeft: '48px',
              marginRight: '48px'
            }}
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-4 w-4" 
                  style={{color: 'rgba(43, 43, 43, 0.4)'}}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Pesquisar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-sm border-none focus:outline-none transition-all duration-300 focus:ring-1 focus:ring-[#BC6C25] focus:ring-opacity-40 placeholder:text-gray-500"
                style={{
                  backgroundColor: 'rgba(254, 250, 224, 0.85)',
                  color: '#2B2B2B',
                  borderRadius: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(254, 250, 224, 0.2)',
                  maxWidth: '280px'
                }}
              />
            </div>
          </div>

          {/* Navegação Desktop - À direita */}
          <div 
            className="hidden md:flex items-center space-x-6"
            style={{
              display: 'flex',
              alignItems: 'center',
              marginRight: '16px',
              gap: '1.5rem'
            }}
          >
            {/* Links de navegação */}
            <nav className="flex items-center space-x-4">
              <Link
                href="/trilhas"
                className="font-medium hover:opacity-80 transition-all duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-md"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px'
                }}
              >
                Trilhas
              </Link>
              <Link
                href="/sobre-o-parque"
                className="font-medium hover:opacity-80 transition-all duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-md"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px'
                }}
              >
                Sobre o Parque
              </Link>
              <Link
                href="/duvidas"
                className="font-medium hover:opacity-80 transition-all duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-md"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  fontSize: '15px',
                  padding: '8px 12px'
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
                  className="hover:bg-[#A85A1F] hover:-translate-y-0.5 transition-all duration-200"
                  style={{
                    backgroundColor: '#BC6C25',
                    color: '#FEFAE0',
                    padding: '9px 18px',
                    fontSize: '14px',
                    borderRadius: '8px',
                    fontWeight: '500',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Menu Mobile */}
          <div 
            className="md:hidden"
            style={{
              marginRight: '16px'
            }}
          >
            <button
              onClick={toggleMobileMenu}
              className="p-2 focus:outline-none transition-colors duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded"
              style={{
                color: '#FEFAE0',
                backgroundColor: 'transparent',
                border: 'none'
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
          <div className="px-8 py-4 space-y-4">
            
            {/* Barra de Pesquisa - Mobile */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className="h-4 w-4" 
                  style={{color: 'rgba(43, 43, 43, 0.4)'}}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Pesquisar trilhas, locais..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 text-sm border-none focus:outline-none focus:ring-1 focus:ring-[#BC6C25] focus:ring-opacity-40"
                style={{
                  backgroundColor: 'rgba(254, 250, 224, 0.9)',
                  color: '#2B2B2B',
                  borderRadius: '16px',
                  border: '1px solid rgba(254, 250, 224, 0.3)'
                }}
              />
            </div>

            {/* Links Mobile */}
            <div className="space-y-2">
              <Link
                href="/trilhas"
                className="block font-medium transition-colors duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-lg"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  display: 'block'
                }}
                onClick={closeMobileMenu}
              >
                Trilhas
              </Link>
              <Link
                href="/sobre-o-parque"
                className="block font-medium transition-colors duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-lg"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  display: 'block'
                }}
                onClick={closeMobileMenu}
              >
                Sobre o Parque
              </Link>
              <Link
                href="/duvidas"
                className="block font-medium transition-colors duration-200 hover:bg-[rgba(254,250,224,0.1)] rounded-lg"
                style={{
                  color: '#FEFAE0',
                  textDecoration: 'none',
                  padding: '12px 16px',
                  display: 'block'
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
