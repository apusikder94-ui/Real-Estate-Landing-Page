import React from "react";

const Testimonials = () => {
  const review = [
    {
      id: 1,
      name: "Alex Godwin ",
      country: "South Africa ",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fames ut dictumst urna, lorem nibh. Pretium leo hendrerit interdum netus",
    },
    {
      id: 2,
      name: "Alex Godwin ",
      country: "South Africa ",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fames ut dictumst urna, lorem nibh. Pretium leo hendrerit interdum netus",
    },
    {
      id: 3,
      name: "Alex Godwin ",
      country: "South Africa ",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fames ut dictumst urna, lorem nibh. Pretium leo hendrerit interdum netus",
    },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 md:px-8 py-24">
      <div className="flex flex-col items-center text-center gap-2 mb-16">
        <h3 className="text-4xl font-bold text-blue-800 text-center">
          Testimonials.{" "}
        </h3>
        <p className="text-center text-lg text-gray-600">
          This is what our client are saying
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {review.map((r) => (
          <div className="p-6 bg-white rounded-2xl space-y-2">
            <p className="text-xl font-semibold">{r.name}</p>
            <p className="text-sm font-semibold">{r.country}</p>
            <p className="leading-relaxed text-gray-600">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
