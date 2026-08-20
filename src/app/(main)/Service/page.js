import Link from 'next/link';

export default function ServicePage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden relative font-sans">
      
      {/* FontAwesome Icon Stylesheet */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
      />

      {/* Ambient Background Lights */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-amber-500 p-[2px] shadow-lg shadow-red-900/40">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center group-hover:bg-transparent transition-all">
                <i className="fa-solid fa-crown text-amber-400 group-hover:text-white text-lg"></i>
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-wider text-white block leading-none">Tuu888</span>
              <span className="text-xs font-semibold text-amber-400">tuu 888</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-house text-xs"></i> หน้าแรก
            </Link>
            <Link href="/About" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-xs"></i> เกี่ยวกับเรา
            </Link>
            <Link href="/Service" className="text-red-500 font-semibold border-b-2 border-red-500 pb-1 flex items-center gap-2">
              <i className="fa-solid fa-cubes text-xs"></i> บริการของเรา
            </Link>
            <Link href="/Contact" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-headset text-xs"></i> ติดต่อเรา
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="relative p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-200 hover:text-white hover:border-red-500/50 transition-all">
              <i className="fa-solid fa-cart-shopping text-base"></i>
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-600 to-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950">
                0
              </span>
            </button>

            <button className="bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
              <i className="fa-solid fa-right-to-bracket text-xs"></i>
              <span>เข้าสู่ระบบ</span>
            </button>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-6 bg-gradient-to-br from-red-950/80 via-slate-950 to-slate-950 rounded-b-[40px] border-b border-red-900/30 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-red-500/30 text-red-300 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Welcome to Our Website
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
              WELCOME TO <br />
              <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                tuu 888 SERVICES
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl font-light">
              พัฒนาเว็บไซต์ แอปพลิเคชัน และระบบสารสนเทศ ด้วยเทคโนโลยีสมัยใหม่ เพื่อยกระดับองค์กรของคุณให้ตอบโจทย์ยุคดิจิทัลอย่างมืออาชีพ
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#services" className="bg-white text-slate-950 font-bold px-7 py-3.5 rounded-full hover:bg-slate-200 transition-all shadow-lg hover:scale-105 active:scale-95 flex items-center gap-2">
                <span>สำรวจบริการทั้งหมด</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </a>
              <Link href="/Contact" className="bg-white/5 border border-white/20 text-white font-semibold px-7 py-3.5 rounded-full hover:border-red-500/50 transition-all flex items-center gap-2">
                <i className="fa-brands fa-line text-green-400"></i>
                <span>ปรึกษาทีมงาน</span>
              </Link>
            </div>
          </div>

          {/* Hero Banner Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-1 bg-gradient-to-b from-red-500/40 via-amber-500/20 to-transparent shadow-2xl shadow-red-900/30">
              <div className="bg-slate-900/90 rounded-[22px] overflow-hidden p-6 backdrop-blur-lg">
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/30 flex items-center justify-center">
                      <i className="fa-solid fa-shield-halved text-red-400 text-xl"></i>
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg">TU888 OFFICIAL</h3>
                      <p className="text-xs text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                        พร้อมให้บริการ
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-48 rounded-xl bg-gradient-to-br from-emerald-900/80 via-slate-900 to-red-950 flex flex-col items-center justify-center text-center p-6 border border-white/10 relative overflow-hidden group">
                  <i className="fa-solid fa-laptop-code text-5xl text-amber-400 mb-3 group-hover:scale-110 transition-transform"></i>
                  <h4 className="font-black text-xl text-white">Tuu888 SERVICE</h4>
                  <p className="text-xs text-slate-300 mt-1">ระบบพัฒนาเว็บ และโซลูชันครบวงจร</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">Our Key Features</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-white">บริการหลักของเราที่พร้อมมอบให้คุณ</p>
          <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white/5 border border-white/10 hover:border-red-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center mb-6">
                <i className="fa-solid fa-cart-shopping text-2xl text-red-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">ช้อปปิ้งออนไลน์</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                เลือกซื้อสินค้าออนไลน์ได้สะดวก รวดเร็ว และง่ายต่อการใช้งาน
              </p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300">
              <span>ดูรายละเอียด</span>
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </a>
          </div>

          <div className="bg-white/5 border border-white/10 hover:border-amber-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center mb-6">
                <i className="fa-solid fa-credit-card text-2xl text-amber-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">ระบบชำระเงิน</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                รองรับช่องทางการชำระเงิน ที่สะดวกสำหรับลูกค้า
              </p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">
              <span>ดูรายละเอียด</span>
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </a>
          </div>

          <div className="bg-white/5 border border-white/10 hover:border-blue-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-6">
                <i className="fa-solid fa-truck-fast text-2xl text-blue-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">บริการจัดส่ง</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                พร้อมจัดส่งสินค้าให้ถึงมือลูกค้า อย่างรวดเร็วและปลอดภัย
              </p>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300">
              <span>ดูรายละเอียด</span>
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </a>
          </div>

          <div className="bg-white/5 border border-white/10 hover:border-emerald-500/40 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center mb-6">
                <i className="fa-solid fa-comments text-2xl text-emerald-400"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">แชทกับเรา</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                มีปัญหาหรือข้อสงสัย สามารถติดต่อสอบถามเราได้ทันที
              </p>
            </div>
            <Link href="/Contact" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300">
              <span>ติดต่อเรา</span>
              <i className="fa-solid fa-chevron-right text-xs"></i>
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}