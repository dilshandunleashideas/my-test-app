"use client";
import Image from "next/image";
import { Abhaya_Libre } from "next/font/google";
import DragScrollCarousel from "./DragScrollCarousel";
import { useRef } from "react";
import HorizontalScrollCarousel from "./HorizontalScrollCarousel";
import SlickCarouselWithProgress from "./HorizontalScrollCarousel";
import image from '@/public/image.svg'
import ani from '@/public/Main Scene.gif'
import Pricing from "./pricing";
import Accordion from "./arc";
import AnimatedAccordionPage from "./animatedAcodian";
import PricingPlans from "./pricing";
import PricingPlan from "./inspricing";
import HelpAssistantWidget from "./helpassistent";
import Contact from "./contact/contact";
import Banner from "./banner";
import VideoPlayer from "./videojs-player";
import poster from "@/public/poster.png"
import HeroSection from "./banner";
import PtsDemo from "./pts";
import MusicFloatingNotes from "./pts";
import ParticleGalaxy from "./pts";
import HeroBanner from "./banner2";

const abhayaLibre = Abhaya_Libre({
  variable: "--font-abhaya_libre",
  subsets: ["latin"],
  weight: "700",
});

export default function Home() {
  const nextSectionRef = useRef<HTMLDivElement>(null);

  const handleScrollEnd = () => {
    nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };


  const videoJsOptions = {
    autoplay: false,
    controls: true,
    responsive: true,
    poster:poster.src,
    fluid: true,
    sources: [
      {
        src: "/2/1.mp4", // Add your video path or URL
        type: "video/mp4",
      },
    ],
  };

  return (



    <>

     {/* <HeroSection/>
     <ParticleGalaxy/> */}
     <HeroBanner/>
    
</>

  );
}
