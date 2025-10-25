import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
export default function Slider(){
  const slides = [
    'https://i.ibb.co/YbG2gQ9/lego.png',
    'https://i.ibb.co/4Spq7fy/train.png',
    'https://i.ibb.co/4P2GB0W/doll.png'
  ];
  return (
    <div className="my-6">
      <Swiper spaceBetween={20} slidesPerView={1} loop>
        {slides.map((src,i)=> (
          <SwiperSlide key={i}>
            <div className="bg-base-100 rounded-xl p-4 shadow-xlsoft flex justify-center">
              <img src={src} alt="slide" className="h-64 object-contain"/>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
