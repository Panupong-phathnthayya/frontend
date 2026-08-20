'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import LoginModal from '@/componets/LoginModal'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const menuItems = [
    { name: 'หน้าแรก', href: '/' },
    { name: 'เกี่ยวกับเรา', href: '/About' },
    { name: 'บริการของเรา', href: '/Service' },
    { name: 'ติดต่อเรา', href: '/Contact' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-900/80 backdrop-blur-md border-b border-white/10 shadow-xl shadow-black/40 py-1'
            : 'bg-transparent py-3'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            
            {/* Crown Logo Section */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              {/* ตราโลโก้มงกุฎ (Crown Icon Container) */}
              <div className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-amber-500 to-amber-300 p-0.5 shadow-lg shadow-red-600/30 group-hover:scale-105 group-hover:shadow-red-600/50 transition-all duration-300">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-amber-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* SVG Crown Icon */}
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 24 24" 
                    fill="currentColor" 
                    className="w-6 h-6 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)] group-hover:rotate-6 transition-transform duration-300"
                  >
                    <path d="M12 2l2.4 5.2L20 5l-2.4 8H6.4L4 5l5.6 2.2L12 2zM5 16h14v2H5v-2z" />
                  </svg>
                </div>
              </div>

              <div className="flex flex-col">
                <h1 className="text-lg sm:text-xl font-black tracking-wider text-white leading-none group-hover:text-amber-400 transition-colors">
                  Tuu888
                </h1>
                <p className="text-[11px] font-semibold text-amber-400 tracking-widest mt-0.5">
                  tuu 888
                </p>
              </div>
            </Link>

            {/* Right Section: Menu, Cart, Login, Mobile Toggle */}
            <div className="flex items-center gap-2 md:gap-4">
              
              {/* Desktop Menu Items */}
              <div className="hidden md:flex items-center gap-1 mr-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="px-4 py-2 text-sm font-medium rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Cart Button */}
              <Link
                href="/cart"
                className="relative p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:border-red-500/50 transition-all duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 sm:w-6 sm:h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                </svg>
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-red-600 to-rose-500 text-[10px] font-bold text-white border-2 border-slate-950 shadow-md">
                  3
                </span>
              </Link>

              {/* Login Button (Desktop) */}
              <div className="hidden md:block">
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  เข้าสู่ระบบ
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden rounded-full p-2.5 bg-white/5 border border-white/10 text-slate-200 hover:text-white transition-all duration-300"
              >
                <div className="space-y-1.5">
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                  <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out origin-top ${
              isOpen ? 'opacity-100 scale-y-100 mb-4' : 'opacity-0 scale-y-0 h-0 overflow-hidden'
            }`}
          >
            <div className="flex flex-col gap-1 p-4 bg-slate-900/95 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl shadow-black/80">
              {menuItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-amber-400 rounded-xl transition-all duration-200 hover:bg-white/5"
                >
                  {item.name}
                </Link>
              ))}
              
              <div className="h-px bg-white/10 my-2 w-full"></div>
             
              <button
                onClick={() => {
                  setIsOpen(false)
                  setIsLoginModalOpen(true)
                }}
                className="mt-1 w-full rounded-xl bg-gradient-to-r from-red-600 to-rose-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition-all hover:from-red-500 hover:to-rose-500"
              >
                เข้าสู่ระบบ
              </button>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </>
  )
}