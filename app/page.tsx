"use client"

import { useEffect } from "react"

export default function HoangHotelPage() {
  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://cdn.botpress.cloud/webchat/v3.3/inject.js"
    script.async = true
    document.body.appendChild(script)

    script.onload = () => {
      // @ts-ignore
      window.botpressWebChat?.init({
        configUrl: "https://files.bpcontent.cloud/2025/10/15/00/20251015003925-PX5XJDF6.json",
      })
    }

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between">
          <div className="text-2xl font-serif tracking-[0.2em] text-foreground">HOANG</div>
          <div className="hidden md:flex items-center gap-12">
            <a href="#rooms" className="text-sm tracking-wider hover:text-accent transition-colors">
              PHÒNG NGHỈ
            </a>
            <a href="#amenities" className="text-sm tracking-wider hover:text-accent transition-colors">
              TIỆN NGHI
            </a>
            <a href="#dining" className="text-sm tracking-wider hover:text-accent transition-colors">
              ẨM THỰC
            </a>
            <a href="#contact" className="text-sm tracking-wider hover:text-accent transition-colors">
              LIÊN HỆ
            </a>
          </div>
          <button className="bg-primary text-primary-foreground px-8 py-3 text-sm tracking-wider hover:bg-primary/90 transition-colors">
            ĐẶT PHÒNG
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
        <img
          src="/luxury-hotel-lobby-with-elegant-chandelier-and-mar.jpg"
          alt="Hoang Hotel"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <h1 className="font-serif text-7xl md:text-9xl text-white mb-8 text-balance leading-[0.95] tracking-tight">
            Sang trọng
            <br />
            vượt thời gian
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-16 text-pretty font-light tracking-wide">
            Nơi sự tinh tế gặp gỡ dịch vụ hoàn hảo
          </p>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
          <span className="text-white/70 text-xs tracking-widest">KHÁM PHÁ</span>
          <div className="w-[1px] h-16 bg-white/30" />
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="text-sm tracking-widest text-accent mb-6">(GIỚI THIỆU)</div>
              <h2 className="font-serif text-6xl md:text-7xl text-foreground mb-8 text-balance leading-tight">
                Chào mừng đến với Hoang Hotel
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p className="text-pretty">
                  Tọa lạc tại trung tâm thành phố, Hoang Hotel là biểu tượng của sự sang trọng và đẳng cấp. Với kiến
                  trúc tinh tế và dịch vụ hoàn hảo, chúng tôi mang đến trải nghiệm nghỉ dưỡng không thể nào quên.
                </p>
                <p className="text-pretty">
                  Mỗi chi tiết được chăm chút tỉ mỉ, từ nội thất cao cấp đến ẩm thực tinh hoa, tất cả nhằm tạo nên
                  khoảnh khắc đáng nhớ cho quý khách.
                </p>
              </div>
            </div>
            <div className="relative h-[700px]">
              <img
                src="/elegant-hotel-room-with-city-view-and-luxury-furni.jpg"
                alt="Luxury Suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="text-sm tracking-widest text-accent mb-6">(PHÒNG NGHỈ)</div>
            <h2 className="font-serif text-6xl md:text-7xl text-foreground text-balance">Không gian đẳng cấp</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="group">
              <div className="relative h-[600px] mb-8 overflow-hidden">
                <img
                  src="/deluxe-hotel-room-with-king-bed-and-modern-design.jpg"
                  alt="Deluxe Room"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-4xl text-foreground mb-4">Phòng Deluxe</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
                Không gian rộng rãi 45m² với thiết kế hiện đại và tầm nhìn thành phố tuyệt đẹp. Nội thất cao cấp và tiện
                nghi đầy đủ.
              </p>
              <button className="flex items-center gap-3 text-sm tracking-widest text-accent group-hover:gap-5 transition-all">
                XEM CHI TIẾT
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>

            <div className="group">
              <div className="relative h-[600px] mb-8 overflow-hidden">
                <img
                  src="/presidential-suite-with-living-room-and-panoramic-.jpg"
                  alt="Presidential Suite"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-serif text-4xl text-foreground mb-4">Presidential Suite</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 text-pretty">
                Căn suite đỉnh cao 120m² với phòng khách riêng, ban công panorama và dịch vụ butler 24/7. Đẳng cấp tuyệt
                đối.
              </p>
              <button className="flex items-center gap-3 text-sm tracking-widest text-accent group-hover:gap-5 transition-all">
                XEM CHI TIẾT
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="text-sm tracking-widest text-accent mb-6">(TIỆN NGHI)</div>
            <h2 className="font-serif text-6xl md:text-7xl text-foreground text-balance">Trải nghiệm hoàn hảo</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="group">
              <div className="relative h-96 mb-8 overflow-hidden">
                <img
                  src="/luxury-hotel-spa-with-massage-room.jpg"
                  alt="Spa"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-4">Spa & Wellness</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Thư giãn tuyệt đối với các liệu pháp spa cao cấp và phòng tập gym hiện đại
              </p>
            </div>

            <div className="group">
              <div className="relative h-96 mb-8 overflow-hidden">
                <img
                  src="/fine-dining-restaurant-with-elegant-table-setting.jpg"
                  alt="Dining"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-4">Ẩm thực tinh hoa</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Trải nghiệm hương vị đỉnh cao từ bếp trưởng Michelin tại nhà hàng của chúng tôi
              </p>
            </div>

            <div className="group">
              <div className="relative h-96 mb-8 overflow-hidden">
                <img
                  src="/rooftop-infinity-pool-overlooking-city-skyline.jpg"
                  alt="Pool"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-4">Hồ bơi vô cực</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">
                Ngắm nhìn toàn cảnh thành phố từ hồ bơi vô cực trên tầng thượng
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-serif text-6xl md:text-8xl mb-8 text-balance leading-tight">Đặt phòng ngay hôm nay</h2>
          <p className="text-xl md:text-2xl mb-16 text-pretty opacity-90 font-light tracking-wide">
            Trải nghiệm sự sang trọng và đẳng cấp tại Hoang Hotel
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-primary-foreground text-primary px-12 py-5 text-sm tracking-widest hover:bg-primary-foreground/90 transition-colors">
              ĐẶT PHÒNG NGAY
            </button>
            <button className="border-2 border-primary-foreground text-primary-foreground px-12 py-5 text-sm tracking-widest hover:bg-primary-foreground/10 transition-colors">
              LIÊN HỆ TƯ VẤN
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-secondary py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-16">
            <div>
              <h3 className="font-serif text-3xl text-foreground mb-6 tracking-[0.2em]">HOANG</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">Biểu tượng của sự sang trọng và đẳng cấp</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-6 tracking-widest text-sm">LIÊN KẾT</h4>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Về chúng tôi
                  </a>
                </li>
                <li>
                  <a href="#rooms" className="hover:text-accent transition-colors">
                    Phòng nghỉ
                  </a>
                </li>
                <li>
                  <a href="#amenities" className="hover:text-accent transition-colors">
                    Tiện nghi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Ưu đãi
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-6 tracking-widest text-sm">LIÊN HỆ</h4>
              <ul className="space-y-3 text-muted-foreground text-sm leading-relaxed">
                <li>123 Đường Sang Trọng</li>
                <li>Quận 1, TP.HCM</li>
                <li>+84 123 456 789</li>
                <li>info@hoanghotel.com</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-6 tracking-widest text-sm">THEO DÕI</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                >
                  <span className="sr-only">Facebook</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 border border-border flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
                >
                  <span className="sr-only">Instagram</span>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-10 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Hoang Hotel. Tất cả quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
