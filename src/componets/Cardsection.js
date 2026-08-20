import Image from 'next/image';

const products = [
  {
    id: 1,
    title: 'หูฟังไร้สาย Noise Cancelling',
    description: 'ตัดเสียงรบกวนได้ดีเยี่ยม แบตเตอรี่ใช้งานได้ยาวนาน 30 ชั่วโมง',
    price: '4,990',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
    tag: 'HOT',
  },
  {
    id: 2,
    title: 'กล้อง Mirrorless 4K',
    description: 'กล้องดิจิตอลความละเอียดสูง พร้อมเลนส์คิท 15-45mm',
    price: '25,900',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80',
    tag: 'RECOMMEND',
  },
  {
    id: 3,
    title: 'นาฬิกาสมาร์ทวอทช์',
    description: 'ติดตามการออกกำลังกาย วัดอัตราการเต้นของหัวใจ กันน้ำได้',
    price: '3,200',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80',
    tag: 'BEST SELLER',
  },
];

export default function Cardsection() {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <div className="mb-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-red-500/30 text-red-400 text-xs font-semibold uppercase tracking-wider">
            <i className="fa-solid fa-fire text-amber-400"></i>
            FEATURED PRODUCTS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">สินค้าแนะนำยอดนิยม</h2>
          <p className="text-slate-400 text-sm max-w-lg mx-auto font-light">
            เลือกชมสินค้าและบริการคุณภาพสูงที่เราคัดสรรมาเพื่อคุณในเดือนนี้
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mt-2"></div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((item) => (
            <div 
              key={item.id}
              className="bg-white/5 border border-white/10 hover:border-red-500/50 rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-red-950/50 flex flex-col justify-between group"
            >
              <div>
                {/* Image Box */}
                <div className="relative w-full h-52 bg-slate-900 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Tag */}
                  <span className="absolute top-3 left-3 bg-red-600/90 text-white text-[10px] font-bold px-3 py-1 rounded-full border border-red-400/30 backdrop-blur-md shadow-md">
                    {item.tag}
                  </span>
                </div>

                {/* Content Box */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Footer / Price & Button */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-white/5 mt-auto">
                <div>
                  <span className="text-xs text-slate-400 block">ราคาพิเศษ</span>
                  <span className="text-xl font-black bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent">
                    ฿{item.price}
                  </span>
                </div>

                <button className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-red-600/20 hover:shadow-red-600/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-2">
                  <i className="fa-solid fa-cart-shopping"></i>
                  <span>เพิ่มลงตะกร้า</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}