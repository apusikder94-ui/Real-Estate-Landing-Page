import React from "react";
import logo from "@/public/Logo.png";
import Image from "next/image";

const Navbar = () => {
  const menu = [
    {
      id: 1,
      name: "Home",
    },
    {
      id: 2,
      name: "Rent",
    },
    {
      id: 3,
      name: "Land",
    },
    {
      id: 4,
      name: "Agent",
    },
    {
      id: 5,
      name: "Contact Us",
    },
  ];
  return (
    <div className="border-b border-black/10 py-4">
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* logo section */}
        <div className="flex items-center justify-center">
          <Image className="h-7 w-auto object-contain" src={logo} alt="logo" />
        </div>
        {/* menu section */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-8">
            {menu.map((m) => (
              <div
                key={m.id}
                className="group cursor-pointer transition-colors duration-300"
              >
                <p className="font-semibold text-sm group-hover:text-blue-500">
                  {m.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        {/* cta section */}
        <div className="flex items-center justify-center">
          <button className="px-6 py-2 bg-blue-600 rounded-xl font-semibold text-gray-50 text-sm">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
