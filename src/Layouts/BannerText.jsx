import React from 'react';
import StoreButtons from './StoreButtons';

const BannerText = () => {
    return (
        <div className="max-w-[1440px] mx-auto text-center px-4 py-10">
      <h1 className="text-4xl md:text-7xl font-bold mb-4">
       <h2> We Build{" "} </h2>
        <span className="text-purple-500">Productive</span> Apps
      </h1>

      <p className="text-gray-600 max-w-3xl mx-auto">
        At <span className="font-semibold text-purple-600">HERO.IO</span>, we craft innovative apps designed 
        to make everyday life simpler, smarter, and more exciting. 
        Our goal is to turn your ideas into digital experiences that truly make an impact.
      </p>

      <StoreButtons/>
    </div>
    );
};

export default BannerText;