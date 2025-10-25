import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

export default function Slider() {
  const slides = [
    '/images/toy1.png',
    '/images/toy2.png',
    '/images/toy3.png'
  ];

  return (
    <div className="my-6">
      <Swiper spaceBetween={20} slidesPerView={1} loop>
        {slides.map((src, i) => (
          <SwiperSlide key={i}>
            <div className="bg-base-100 rounded-xl p-4 shadow-xlsoft flex justify-center">
              <img src={src} alt={`Toy ${i + 1}`} className="h-64 object-contain" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

