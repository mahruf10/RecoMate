import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

// 🔥 MUST HAVE CSS
import "swiper/css";
import "swiper/css/effect-fade";

const HomeSlider = () => {
  const slides = [
    {
      id: 1,
      image: "https://cdn.bdstall.com/product-image/giant_232947.jpg",
    },
    {
      id: 2,
      image: "https://istockbd.com/cdn/shop/files/iPhone-17-Pro-Max-price-in-Bangladesh.webp?v=1757487817&width=720",
    },
    {
      id: 3,
      image: "https://cdn.bdstall.com/product-image/giant_250309.jpg",
    },
    {
      id: 4,
      image:
        "https://www.tbsnews.net/sites/default/files/styles/infograph/public/images/2023/06/20/design_living_room_3_0.jpg",
    },
  ];

  return (
//  


 <section className="w-full bg-white">
      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 2800, disableOnInteraction: false }}
        loop
        speed={900}
        className="h-[260px] md:h-[340px] lg:h-[420px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full h-full flex items-center justify-center bg-white">
              <img
                src={slide.image}
                alt=""
                className="h-full max-w-full object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>


  );
};

export default HomeSlider;
