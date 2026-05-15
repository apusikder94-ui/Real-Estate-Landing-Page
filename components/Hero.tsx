import React from "react";
import heroImg from "@/public/hero.png";
import Image from "next/image";
const Hero = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 h-[90vh] pt-10 md:pt-0">
      <div className="grid grid-cols-1 md:grid-cols-2 h-full items-center">
        {/* left section */}
        <div className="flex flex-col items-center md:items-start space-y-8">
          <h3 className="text-6xl leading-tight text-blue-800 text-center md:text-start">
            Helping you find the property of your dreams.
          </h3>
          <p className="text-xl text-gray-600 leading-relaxed text-center md:text-start">
            Creating quality urban lifestyles,building <br /> stronger
            communities
          </p>
          <div className="flex items-center gap-10">
            <button className="px-6 py-2 bg-blue-600 rounded-xl font-semibold text-gray-50 text-sm">
              Learn More
            </button>
            <div className="">{/* <Play /> */}</div>
          </div>
        </div>
        {/* right section */}
        <div className="relative h-78 md:h-102 w-auto">
          <Image fill className="object-contain" src={heroImg} alt="hero" />
        </div>
      </div>
    </div>
  );
};

export default Hero;
