import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="bg-slate-950 text-white min-h-screen overflow-x-hidden relative font-sans">
      
      {/* FontAwesome Icon Stylesheet */}
      <link 
        rel="stylesheet" 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" 
      />

      {/* Ambient Background Lights */}
      <div className="fixed top-0 left-1/3 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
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
            <Link href="/Service" className="text-slate-300 hover:text-red-400 transition-colors flex items-center gap-2">
              <i className="fa-solid fa-cubes text-xs"></i> บริการของเรา
            </Link>
            <Link href="/Contact" className="text-red-500 font-semibold border-b-2 border-red-500 pb-1 flex items-center gap-2">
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

      {/* Hero Contact Section */}
      <section className="relative pt-12 pb-20 px-6 bg-gradient-to-br from-red-950/60 via-slate-950 to-slate-950 rounded-b-[40px] border-b border-red-900/30">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-red-500/30 text-red-300 text-xs font-semibold uppercase tracking-wider">
            <i className="fa-solid fa-headset text-amber-400"></i>
            CONTACT US
          </div>

          <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
            สอบถามข้อมูลเพิ่มเติม หรือ <br />
            <span className="bg-gradient-to-r from-white via-red-200 to-red-400 bg-clip-text text-transparent">
              ปรึกษาทีมงาน เสี่ยตู่888
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto font-light">
            เราพร้อมบริการและตอบทุกข้อสงสัยของคุณ ตลอด 24 ชั่วโมง เลือกช่องทางที่คุณสะดวกได้เลย
          </p>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Info Cards (Left Side) */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <i className="fa-solid fa-paper-plane text-red-500"></i>
              ช่องทางการติดต่อ
            </h2>

            {/* Line Official */}
            <div className="bg-white/5 border border-white/10 hover:border-green-500/40 rounded-2xl p-5 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 text-green-400 border border-green-500/30 flex items-center justify-center text-2xl shrink-0">
                <i className="fa-brands fa-line"></i>
              </div>
              <div className="grow">
                <h3 className="text-xs text-slate-400 uppercase font-semibold">Line Official</h3>
                <p className="text-lg font-bold text-white">@Tuu888</p>
              </div>
              <a href="#" className="bg-green-600 hover:bg-green-500 text-white text-xs px-4 py-2 rounded-xl font-semibold transition-colors">
                แอดไลน์
              </a>
            </div>

            {/* Phone Support */}
            <div className="bg-white/5 border border-white/10 hover:border-amber-500/40 rounded-2xl p-5 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center text-xl shrink-0">
                <i className="fa-solid fa-phone"></i>
              </div>
              <div>
                <h3 className="text-xs text-slate-400 uppercase font-semibold">เบอร์โทรศัพท์</h3>
                <p className="text-lg font-bold text-white">02-888-8888</p>
              </div>
            </div>

            {/* Email Support */}
            <div className="bg-white/5 border border-white/10 hover:border-red-500/40 rounded-2xl p-5 transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30 flex items-center justify-center text-xl shrink-0">
                <i className="fa-solid fa-envelope"></i>
              </div>
              <div>
                <h3 className="text-xs text-slate-400 uppercase font-semibold">อีเมลฝ่ายบริการลูกค้า</h3>
                <p className="text-base font-bold text-white">support@tuu888.com</p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-gradient-to-br from-red-950/40 to-slate-900 border border-red-900/30 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <i className="fa-solid fa-clock"></i>
                เวลาทำการ
              </div>
              <p className="text-slate-300 text-sm">
                ทีมงานพร้อมให้บริการตลอด 24 ชั่วโมง 7 วัน ไม่มีวันหยุด
              </p>
            </div>
          </div>

          {/* Contact Form (Right Side) */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-lg relative overflow-hidden">
              <h2 className="text-2xl font-bold text-white mb-2">ส่งข้อความถึงเรา</h2>
              <p className="text-slate-400 text-sm mb-6">กรอกข้อมูลด้านล่าง ทีมงานจะติดต่อกลับโดยเร็วที่สุด</p>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">ชื่อ-นามสกุล</label>
                    <input 
                      type="text" 
                      placeholder="ระบุชื่อของคุณ" 
                      className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-2">เบอร์โทรศัพท์</label>
                    <input 
                      type="text" 
                      placeholder="08X-XXX-XXXX" 
                      className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">เรื่องที่ต้องการติดต่อ</label>
                  <select className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-red-500 transition-colors">
                    <option>สอบถามบริการเว็บไซต์ / แอปพลิเคชัน</option>
                    <option>แจ้งปัญหาการใช้งาน / ฝ่ายเทคนิค</option>
                    <option>สอบถามการชำระเงิน</option>
                    <option>อื่นๆ</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">รายละเอียดข้อความ</label>
                  <textarea 
                    rows="4" 
                    placeholder="พิมพ์รายละเอียดที่ต้องการติดต่อ..." 
                    className="w-full bg-slate-900/80 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-red-500 transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="button" 
                  className="w-full bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-600/30 hover:shadow-red-600/50 transition-all flex items-center justify-center gap-2"
                >
                  <i className="fa-solid fa-paper-plane text-xs"></i>
                  <span>ส่งข้อความ</span>
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}