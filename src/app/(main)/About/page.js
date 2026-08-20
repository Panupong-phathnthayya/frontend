import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden relative font-sans">
      
      {/* FontAwesome Icon Stylesheet */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
      />

      {/* Ambient Background Lights */}
      <div className="fixed top-0 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-10 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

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
            <Link href="/About" className="text-red-500 font-semibold border-b-2 border-red-500 pb-1 flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-xs"></i> เกี่ยวกับเรา
            </Link>
            <Link href="/Service" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-cubes text-xs"></i> บริการของเรา
            </Link>
            <Link href="#" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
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

      {/* Hero About Section */}
      <section className="relative pt-16 pb-24 px-6 bg-gradient-to-br from-red-950/60 via-slate-950 to-slate-950 rounded-b-[40px] border-b border-red-900/30">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-red-500/30 text-red-300 text-xs font-semibold uppercase tracking-wider">
              <i className="fa-solid fa-users text-amber-400"></i>
              ABOUT Tuu888
            </div>

            <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight">
              เราคือผู้นำด้าน <br />
              <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
                เทคโนโลยี & ซอฟต์แวร์โซลูชัน
              </span>
            </h1>

            <p className="text-slate-300 text-base leading-relaxed font-light">
              <strong className="text-white font-semibold">Tuu888</strong> มุ่งมั่นสร้างสรรค์นวัตกรรมดิจิทัลระดับมืออาชีพ พัฒนาเว็บไซต์ เว็บแอปพลิเคชัน และระบบสารสนเทศอัตโนมัติ ด้วยทีมงานผู้เชี่ยวชาญเพื่อยกระดับธุรกิจของคุณให้เหนือกว่าคู่แข่ง
            </p>

            {/* Core Values Bullets */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600/20 text-red-400 flex items-center justify-center shrink-0 mt-0.5 border border-red-500/30">
                  <i className="fa-solid fa-check text-xs"></i>
                </div>
                <p className="text-slate-300 text-sm"><strong className="text-white">มุ่งเน้นคุณภาพ:</strong> พัฒนาระบบด้วยเทคโนโลยีที่ทันสมัยและเสถียรที่สุด</p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-600/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 border border-amber-500/30">
                  <i className="fa-solid fa-check text-xs"></i>
                </div>
                <p className="text-slate-300 text-sm"><strong className="text-white">ปลอดภัยสูงสุด:</strong> ระบบการจัดการข้อมูลและระบบชำระเงินมาตรฐานสากล</p>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-600/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                  <i className="fa-solid fa-check text-xs"></i>
                </div>
                <p className="text-slate-300 text-sm"><strong className="text-white">ดูแลใส่ใจ 24/7:</strong> ทีมงานซัพพอร์ตคอยดูแลและแก้ไขปัญหาให้คุณตลอดเวลา</p>
              </div>
            </div>
          </div>

          {/* About Interactive Graphic Box */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-red-500/30 via-amber-500/20 to-transparent shadow-2xl">
              <div className="bg-slate-900/90 rounded-[22px] p-8 backdrop-blur-lg border border-white/10 space-y-6">
                
                <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-3xl text-white shadow-lg shadow-red-900/50">
                    <i className="fa-solid fa-rocket"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">วิสัยทัศน์ของเรา</h3>
                    <p className="text-xs text-slate-400">Our Vision & Mission</p>
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  "สร้างสรรค์เครื่องมือและระบบดิจิทัลที่เข้าถึงง่าย รวดเร็ว และมีประสิทธิภาพ เพื่อช่วยให้องค์กรและผู้ประกอบการเติบโตอย่างมั่นคงในยุคดิจิทัล"
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                    <h4 className="text-3xl font-black text-amber-400">5+ ปี</h4>
                    <p className="text-xs text-slate-400 mt-1">ประสบการณ์พัฒนาซอฟต์แวร์</p>
                  </div>
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-center">
                    <h4 className="text-3xl font-black text-red-400">100%</h4>
                    <p className="text-xs text-slate-400 mt-1">ความพึงพอใจจากลูกค้า</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2">Why Choose Us</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-white">ทำไมต้องเลือก tuu 888</p>
          <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-red-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-red-600/20 text-red-400 flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-code"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">โค้ดคุณภาพสูง</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              พัฒนาด้วย Framework สมัยใหม่ เช่น Next.js และ React ทำให้เว็บทำงานได้รวดเร็ว ลื่นไหล และรองรับ SEO
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-amber-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-amber-600/20 text-amber-400 flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-wand-magic-sparkles"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">ดีไซน์ทันสมัย</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              ออกแบบ UI/UX ให้ใช้งานง่าย ดูสวยงาม รองรับการแสดงผลทุกหน้าจอทั้ง มือถือ แท็บเล็ต และคอมพิวเตอร์
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-emerald-500/40 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center text-xl mb-6">
              <i className="fa-solid fa-headset"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">พร้อมซัพพอร์ตตลอดเวลา</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              เราไม่ทิ้งลูกค้า มีทีมงานพร้อมให้คำปรึกษา แนะนำการใช้งาน และแก้ไขปัญหาต่างๆ ตลอดการใช้งาน
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}