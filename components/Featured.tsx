import React from "react";
import img1 from "@/public/Rectangle 4.png";
import img2 from "@/public/Rectangle 4 (1).png";
import img3 from "@/public/Rectangle 4 (2).png";
import Image from "next/image";
const Featured = () => {
  const house = [
    {
      id: 1,
      img: img1,
      name: "The Palace",
      location: "Lekki,phase 2",
      status: "Duplex",
      price: 20000,
    },
    {
      id: 1,
      img: img2,
      name: "The Palace",
      location: "Lekki,phase 2",
      status: "Duplex",
      price: 20000,
    },
    {
      id: 1,
      img: img3,
      name: "The Palace",
      location: "Lekki,phase 2",
      status: "Duplex",
      price: 20000,
    },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      <div className="flex flex-col items-center gap-2 mb-16">
        <h3 className="text-4xl font-bold text-blue-800">
          Our Featured Properties.{" "}
        </h3>
        <p className="text-lg leading-relaxed text-center text-gray-600">
          One of our biggest product to be featured and that has sold <br /> out
          the most.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {house.map((h) => (
          <div key={h.id} className="p-4 bg-white rounded-2xl shadow">
            <Image
              className="object-contain md:object-contain h-64 md:h-50 w-auto"
              src={h.img}
              alt={h.name}
            />
            <div className=" py-6 flex-col space-y-2 p-2">
              <div className="flex items-center justify-between">
                <p className="text-xl font-semibold">{h.name}</p>
                <p className="text-sm font-semibold">{h.status}</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-gray-600">{h.location}</p>
                <p className="text-lg font-semibold text-blue-500">
                  $ {h.price}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Featured;
