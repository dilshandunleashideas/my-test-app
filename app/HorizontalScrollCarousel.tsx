'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/effect-creative';

import Image from 'next/image';
import { motion } from 'framer-motion';
import logo from '@/public/logo.svg';
import bgIcon1 from '@/public/background-icn-1.svg';
import bgIcon2 from '@/public/back-icn-3.svg';
import image from '@/public/image.svg';
import circle from '@/public/circle3.svg';
import line from '@/public/line3.svg';
import { Courgette } from 'next/font/google';

const courgette = Courgette({
  subsets: ['latin'],
  weight: '400',
});

export default function HorizontalScrollCarousel() {
  return (
    <>
      <h1 className={`${courgette.className} text-4xl text-center my-8`}>text</h1>
      <div className="bg-white dark:bg-black text-[#061116] dark:text-white px-4">
        <Swiper
          modules={[Autoplay, EffectCreative]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          effect="creative"
          creativeEffect={{
            prev: {
              shadow: true,
              translate: ['-120%', 0, -500],
              rotate: [0, 0, -15],
            },
            next: {
              shadow: true,
              translate: ['120%', 0, -500],
              rotate: [0, 0, 15],
            },
          }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {[
            {
              title1: 'Personalized',
              title2: 'Study Plans',
              icon: bgIcon1,
              underline: circle,
            },
            {
              title1: 'Standards Based',
              title2: 'Instructions',
              icon: bgIcon2,
              underline: line,
            },
            {
              title1: 'Personalized',
              title2: 'Study Plans',
              icon: bgIcon1,
              underline: circle,
            },
            {
              title1: 'Goal Driven',
              title2: 'Learning Paths',
              icon: bgIcon2,
              underline: line,
            },
          ].map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                viewport={{ once: true }}
                className="relative h-full p-6 min-h-[260px] flex flex-col justify-between bg-[#BCEEED] rounded-2xl shadow-xl"
              >
                <Image src={logo} alt="Logo" width={65} height={65} />
                <Image
                  src={item.icon}
                  alt="Top Right Icon"
                  width={50}
                  height={50}
                  className="absolute top-2 right-2"
                />
                <div className="flex justify-between items-center">
                  <div className="text-base font-semibold text-gray-800">
                    <h1 className="text-[#17C3C0] sm:text-2xl text-xl relative">
                      <span className="relative inline-block">
                        <span className={`${courgette.className} z-10 relative`}>
                          {item.title1}
                        </span>
                        <Image
                          src={item.underline}
                          alt="Underline Decoration"
                          width={280}
                          height={100}
                          className="absolute -bottom-2 -left-1 z-0"
                        />
                      </span>{' '}
                      <span className="text-[#0F6362]">{item.title2}</span>
                    </h1>
                  </div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <Image
                      src={image}
                      alt="Illustration"
                      width={180}
                      height={180}
                    />
                  </motion.div>
                </div>
                <p className="text-[#666] pt-2">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Exercitationem, laborum.
                </p>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
