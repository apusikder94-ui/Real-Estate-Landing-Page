import React from "react";
import img1 from "@/public/address mark.png";
import img2 from "@/public/Secure data protection with fingerprint and lock (1).png";
import img3 from "@/public/Smart house.png";
import Image from "next/image";
const Service = () => {
  const card = [
    {
      id: 1,
      img: img1,
      name: "Find Home",
      desc: "Our properties are located at prime areas where by there won’t be problem with transportation",
    },
    {
      id: 2,
      img: img3,
      name: "Make payments ",
      desc: "Our estates comes with good network,portable water , 24hrs light and round the clock security.",
    },
    {
      id: 3,
      img: img2,
      name: "Make it Official ",
      desc: "We have been in business for over 32 years,for client outside the country you can trust  us to deliver well. ",
    },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      <div className="flex flex-col gap-2 items-center mb-16">
        <h3 className="text-4xl font-bold text-center text-blue-800">How it works. </h3>
        <p className="text-xl text-gray-600  leading-relaxed">
          This is how our products works{" "}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {card.map((c) => (
          <div className="flex flex-col items-center gap-6 bg-white p-10 rounded-xl py-20">
            <Image
              className="h-16 w-16 object-contain"
              src={c.img}
              alt="apu"
            />
            <div className="text-center  flex flex-col gap-4">
              <p className="text-2xl font-semibold">{c.name}</p>
              <p className="text-lg text-gray-700 ">{c.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Service;
