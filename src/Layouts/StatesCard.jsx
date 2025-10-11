import React from "react";

const StatesCard = () => {
  return (
    <div className="bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white py-10 w-full">
      <h2 className="text-3xl font-bold text-center mb-8">
        Trusted By Millions, Built For You
      </h2>

      <div className="stats stats-vertical lg:stats-horizontal w-full justify-center text-center bg-transparent">
        <div className="stat my-3">
          <div className="stat-title text-white/80 text-sm">
            Total Downloads
          </div>
          <div className="stat-value p-4 text-4xl font-extrabold">29.6M</div>
          <div className="stat-desc text-white/70 text-sm">
            13% More Than Last Month
          </div>
        </div>

        <div className="stat my-3">
          <div className="stat-title text-white/80 text-sm">Total Reviews</div>
          <div className="stat-value p-4 text-4xl font-extrabold">906K</div>
          <div className="stat-desc text-white/70 text-sm">
            48% More Than Last Month
          </div>
        </div>

        <div className="stat my-3">
          <div className="stat-title text-white/80 text-sm">Active Apps</div>
          <div className="stat-value p-4 text-4xl font-extrabold">132+</div>
          <div className="stat-desc text-white/70 text-sm">
            11 More This Launch
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatesCard;
