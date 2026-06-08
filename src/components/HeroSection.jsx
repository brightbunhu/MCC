import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import { motion } from 'framer-motion';
import { FiMusic, FiPlay, FiHeart } from 'react-icons/fi';
import team1 from '../assets/team photo.webp';
import team2 from '../assets/team2 photo.webp';
import team3 from '../assets/team3 photo.webp';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background carousel */}
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        modules={[Autoplay, EffectFade]}
        className="absolute inset-0 w-full h-full z-0"
      >
        <SwiperSlide>
          <img src={team1} alt="Team 1" className="object-cover w-full h-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={team2} alt="Team 2" className="object-cover w-full h-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={team3} alt="Team 3" className="object-cover w-full h-full" />
        </SwiperSlide>
      </Swiper>
      {/* Subtle dark overlay */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
            <h1 className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-2xl">Midlands Catholic Chorale</h1>
      </div>
    </section>
  );
};

export default HeroSection;
