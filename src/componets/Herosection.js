import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden relative font-sans">
      
      {/* FontAwesome Icon Stylesheet */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
      />

      {/* Ambient Background Lights */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-red-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed top-1/3 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="fixed bottom-10 right-10 w-96 h-96 bg-rose-600/10 rounded-full blur-[130px] pointer-events-none" />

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
            <Link href="/" className="text-red-500 font-semibold border-b-2 border-red-500 pb-1 flex items-center gap-2">
              <i className="fa-solid fa-house text-xs"></i> หน้าแรก
            </Link>
            <Link href="/About" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-xs"></i> เกี่ยวกับเรา
            </Link>
            <Link href="/Service" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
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

      {/* Main Hero Section */}
      <section className="relative pt-20 pb-28 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500/10 to-amber-500/10 border border-red-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
              <i className="fa-solid fa-fire text-red-500 animate-bounce"></i>
              นวัตกรรมดิจิทัลที่คุณไว้วางใจ
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              ยกระดับธุรกิจของคุณสู่ <br />
              <span className="bg-gradient-to-r from-red-500 via-amber-400 to-rose-500 bg-clip-text text-transparent">
                ความสำเร็จระดับพรีเมียม
              </span>
            </h1>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl font-light mx-auto lg:mx-0">
              ยินดีต้อนรับสู่ <strong className="text-white font-semibold">Tuu888</strong> แพลตฟอร์มผู้ให้บริการดิจิทัลครบวงจร ออกแบบระบบที่ทันสมัย รวดเร็ว และปลอดภัยเพื่อรองรับทุกความต้องการของคุณ
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <Link href="/Service" className="bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold px-8 py-4 rounded-full shadow-xl shadow-red-600/30 hover:shadow-red-600/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                <span>เริ่มใช้งานเลย</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </Link>
              <Link href="/About" className="bg-white/5 border border-white/15 hover:border-amber-500/50 text-white font-semibold px-8 py-4 rounded-full backdrop-blur-md hover:bg-white/10 transition-all flex items-center gap-2">
                <i className="fa-solid fa-circle-play text-amber-400"></i>
                <span>เกี่ยวกับเรา</span>
              </Link>
            </div>
          </div>

          {/* Hero Decorative Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl p-1 bg-gradient-to-b from-red-500/50 via-amber-500/30 to-transparent shadow-2xl shadow-red-950/80">
              <div className="bg-slate-900/90 rounded-[22px] overflow-hidden p-6 backdrop-blur-xl border border-white/10 space-y-6">
                
                {/* Header inside Card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-600/20 border border-red-500/40 flex items-center justify-center text-amber-400">
                      <i className="fa-solid fa-bolt text-lg"></i>
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">SYSTEM ONLINE</h3>
                      <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        พร้อมใช้งาน 24 ชั่วโมง
                      </p>
                    </div>
                  </div>
                  <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-full border border-amber-500/30">
                    VIP 888
                  </span>
                </div>

                {/* Banner Display */}
                <div className="h-52 rounded-2xl bg-gradient-to-tr from-red-950 via-slate-900 to-slate-950 p-6 border border-white/10 flex flex-col justify-between relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                  
                  <div className="space-y-1 relative z-10">
                    <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">PROMOTION</span>
                    <h4 className="text-xl font-black text-white">แพ็กเกจสุดพิเศษประจำเดือน</h4>
                  </div>

                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <p className="text-xs text-slate-400">เริ่มต้นเพียง</p>
                      <p className="text-2xl font-black text-amber-400">฿888 <span className="text-xs font-normal text-slate-400">/ เดือน</span></p>
                    </div>
                    <Link href="/Service" className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md">
                      เลือกแพ็กเกจ
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md">
          <div className="text-center p-4 border-r border-white/10 last:border-none">
            <h3 className="text-3xl md:text-4xl font-black text-amber-400">99.9%</h3>
            <p className="text-xs text-slate-400 mt-1">Uptime เสถียรสูงสุด</p>
          </div>
          <div className="text-center p-4 md:border-r border-white/10">
            <h3 className="text-3xl md:text-4xl font-black text-red-400">10k+</h3>
            <p className="text-xs text-slate-400 mt-1">ผู้ใช้งานที่ไว้วางใจ</p>
          </div>
          <div className="text-center p-4 border-r border-white/10">
            <h3 className="text-3xl md:text-4xl font-black text-amber-400">24/7</h3>
            <p className="text-xs text-slate-400 mt-1">ทีมงานดูแลตลอดเวลา</p>
          </div>
          <div className="text-center p-4">
            <h3 className="text-3xl md:text-4xl font-black text-red-400">100%</h3>
            <p className="text-xs text-slate-400 mt-1">ปลอดภัยด้วย SSL</p>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest">FEATURES</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-white">สิ่งที่คุณจะได้รับจาก Tuu888</p>
          <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-red-500/50 hover:bg-white/[0.07] transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-gauge-high"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">ความเร็วสูงสุด</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              สถาปัตยกรรมระบบที่ได้รับการปรับแต่งมาอย่างดี ทำงานรวดเร็ว ไม่มีสะดุด ปรับแต่งเพื่อ SEO โดยเฉพาะ
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-amber-500/50 hover:bg-white/[0.07] transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">ความปลอดภัยขั้นสูง</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ปกป้องข้อมูลของคุณด้วยระบบการเข้ารหัสที่รัดกุม พร้อมระบบสำรองข้อมูลอัตโนมัติป้องกันข้อมูลสูญหาย
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-emerald-500/50 hover:bg-white/[0.07] transition-all group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-2xl mb-6 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-headset"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">ซัพพอร์ตระดับมืออาชีพ</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ทีมผู้เชี่ยวชาญพร้อมให้คำแนะนำ คำปรึกษา และแก้ไขปัญหาให้คุณอย่างรวดเร็วตลอด 24 ชั่วโมง
            </p>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-red-950/80 via-slate-900 to-red-950/80 border border-red-500/30 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-white">พร้อมเริ่มต้นโปรเจกต์ของคุณแล้วหรือยัง?</h2>
            <p className="text-slate-300 text-sm md:text-base font-light">
              ให้  tuu 888 เป็นส่วนหนึ่งในการขับเคลื่อนธุรกิจและระบบของคุณสู่ความสำเร็จ
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link href="/Contact" className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold px-8 py-3.5 rounded-full shadow-lg shadow-red-600/40 hover:scale-105 active:scale-95 transition-all">
                ติดต่อเราทันที
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}