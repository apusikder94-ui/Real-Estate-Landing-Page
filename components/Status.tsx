import { ArrowDown, Search } from "lucide-react";
import React from "react";

const Status = () => {
  return (
    <div className="pb-24">
      <div className="max-w-6xl mx-auto px-6 md:px-8 p-6 bg-white rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 h-full items-center">
          <div className="flex flex-col items-start gap-2">
            <p className="flex items-center gap-2 font-semibold text-blue-500">
              Location <ArrowDown size={19} />
            </p>
            <p className="flex items-center text-gray-500">Lekki</p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="flex items-center gap-2 font-semibold text-blue-500">
              Property Type <ArrowDown size={19} />
            </p>
            <p className="flex items-center text-gray-500">Duplex </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="flex items-center gap-2 font-semibold text-blue-500">
              Max Price <ArrowDown size={19} />
            </p>
            <p className="flex items-center text-gray-500">$10,000 </p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <button className="flex items-center justify-center font-semibold gap-3 p-3 px-8 text-white bg-blue-600 rounded-2xl">
                <Search size={20}/> Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Status;
