import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/Dee’s Estate (1).png";

const Footer = () => {
  const footerLinks = [
    {
      title: "Property",
      links: [
        "House",
        "Apartment",
        "Villa",
        "Office Space",
      ],
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Careers",
        "Our Team",
        "Contact",
      ],
    },
    {
      title: "Support",
      links: [
        "Help Center",
        "Privacy Policy",
        "Terms & Conditions",
        "FAQs",
      ],
    },
  ];

  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-20">
        
        {/* top section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 border-b border-white/20 pb-14">
          
          {/* left section */}
          <div className="md:col-span-2 space-y-6">
            <Image
              className="h-8 w-auto object-contain"
              src={logo}
              alt="logo"
            />

            <p className="text-gray-300 leading-relaxed max-w-md text-base">
              Solution for easy and flexible house hunting. You can trust us
              anywhere through this platform and find your dream property
              quickly and safely.
            </p>

            {/* social icons */}
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-white/10 hover:bg-white hover:text-blue-900 duration-300 flex items-center justify-center cursor-pointer">
                F
              </div>

              <div className="h-10 w-10 rounded-full bg-white/10 hover:bg-white hover:text-blue-900 duration-300 flex items-center justify-center cursor-pointer">
                T
              </div>

              <div className="h-10 w-10 rounded-full bg-white/10 hover:bg-white hover:text-blue-900 duration-300 flex items-center justify-center cursor-pointer">
                I
              </div>
            </div>
          </div>

          {/* right section */}
          {footerLinks.map((section, index) => (
            <div key={index} className="space-y-6">
              <h3 className="text-xl font-semibold">
                {section.title}
              </h3>

              <div className="flex flex-col gap-4">
                {section.links.map((link, i) => (
                  <Link
                    key={i}
                    href="/"
                    className="text-gray-300 hover:text-white duration-300"
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* bottom section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-300 text-sm text-center md:text-left">
            © 2026 Dee’s Estate. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-300">
            <Link href="/" className="hover:text-white duration-300">
              Privacy
            </Link>

            <Link href="/" className="hover:text-white duration-300">
              Terms
            </Link>

            <Link href="/" className="hover:text-white duration-300">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;