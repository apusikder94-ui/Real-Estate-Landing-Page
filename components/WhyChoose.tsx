import Image from "next/image";
import React from "react";
import img1 from "@/public/Rectangle 3.png";
import { CircleCheckBig } from "lucide-react";
const WhyChoose = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="relative h-113 flex items-center justify-center">
          <Image className="object-contain" fill src={img1} alt="img" />
        </div>
        <div className="flex flex-col items-center md:items-start justify-center gap-6">
          <h3 className="text-3xl font-bold text-blue-800 text-center md:text-center">
            Why you should choose us.{" "}
          </h3>
          <p className="text-lg text-gray-600 text-center md:text-start">
            Creating quality urban lifestyles,building stronger <br />{" "}
            communities
          </p>
          <div className="flex flex-col items-center md:items-start gap-6 w-full">
            <div className="flex items-center justify-between w-80">
              <p className="flex gap-3 text-lg text-blue-600 font-semibold">
                <CircleCheckBig />
                World class
              </p>
              <p className="flex gap-3 text-lg text-blue-600 font-semibold">
                <CircleCheckBig />
                Affordable
              </p>
            </div>
            <div className="flex items-center justify-between w-80">
              <p className="flex gap-3 text-lg text-blue-600 font-semibold">
                <CircleCheckBig />
                Trusted
              </p>
              <p className="flex gap-3 text-lg text-blue-600 font-semibold">
                <CircleCheckBig />
                Amenities
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
