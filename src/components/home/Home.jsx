import React, { useRef } from "react";
import { FaAngleRight, FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import categories from "../../data/categories";

const slides = [
  {
    subtitle: "CAPPELLINI",
    title: "Wooden Lounge Chairs.",
    description: "Timeless curves, handcrafted wood and museum-level comfort.",
    price: "$999.00",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
  {
    subtitle: "MINIMAL LINE",
    title: "Nordic Dining Set.",
    description: "Bright oak tones designed for everyday family moments.",
    price: "$799.00",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
  },
  {
    subtitle: "URBAN STUDIO",
    title: "Accent Sofa Collection.",
    description: "Soft textures with clean silhouettes for modern interiors.",
    price: "$649.00",
    image:
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=1200&q=80",
  },
];

const Home = () => {

  return (
    <section className="container my-5">
      <div className="grid lg:grid-cols-12 border border-black/10">
        <aside className="hidden lg:block lg:col-span-3 border-r border-black/10 bg-white">
          <h3 className="bg-[#82ba2c] text-white font-semibold tracking-wide px-5 py-3 uppercase text-sm">
            Browse Categories
          </h3>
          <ul>
            {categories.map((item) => {
              const Icon = item.icon;
              const hasChildren =
                Array.isArray(item.children) && item.children.length > 0;

              return (
                <li
                  key={item.title}
                  className="group relative border-b border-black/8 last:border-b-0 px-5 py-3 text-[15px] font-medium text-black/80 hover:bg-black/[0.03] transition duration-200 cursor-pointer"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <Icon className="text-lg text-black/70" />
                      {item.title}
                    </span>
                    {hasChildren && <FaAngleRight className="text-black/35" />}
                  </span>

                  {hasChildren && (
                    <div className="absolute left-full top-0 z-20 min-w-[220px] bg-white border border-black/10 shadow-lg opacity-0 invisible translate-x-5 group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li
                            key={child}
                            className="px-4 py-2 text-sm text-black/70 hover:bg-black/[0.03] hover:text-black transition"
                          >
                            {child}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="lg:col-span-9 col-span-12 relative h-[340px] sm:h-[400px] md:h-[460px] bg-[#f6f6f6]">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            slidesPerView={1}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            navigation={{
              nextEl: ".next-btn",
              prevEl: ".prev-btn",
            }}
            pagination={{ clickable: true }}
            
            className="!h-full"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.title} className="!h-full">
                <article className="h-full flex flex-col md:grid md:grid-cols-2">
                  {/* text */}
                  <div className="flex-1 flex flex-col justify-center px-6 py-8 md:p-12">
                    <p className="text-black/35 text-xs sm:text-sm md:text-base tracking-widest font-semibold uppercase">
                      {slide.subtitle}
                    </p>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight font-semibold text-black/80 mt-2 md:mt-3">
                      {slide.title}
                    </h2>
                    <p className="hidden sm:block text-black/50 mt-3 text-sm md:text-base max-w-[420px]">
                      {slide.description}
                    </p>
                    <p className="text-[#82ba2c] text-2xl sm:text-3xl md:text-4xl mt-4 font-medium">
                      {slide.price}
                    </p>
                  </div>

                  {/* image — hidden on mobile, shown md+ */}
                  <div className="hidden md:flex h-full items-center justify-center p-6 lg:p-10">
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-[260px] lg:h-[360px] object-cover rounded-2xl shadow-xl"
                    />
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="prev-btn home-swiper-arrow absolute left-3 top-1/2 -translate-y-1/2 z-10">
            <FaChevronLeft />
          </button>
          <button className="next-btn home-swiper-arrow absolute right-3 top-1/2 -translate-y-1/2 z-10">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
