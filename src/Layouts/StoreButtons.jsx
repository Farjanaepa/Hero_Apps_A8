import React from 'react';

import googleplay from '../assets/playstore.png'
import appplay from '../assets/appstore.png'
  export default function StoreButtons() {
  return (
    <div className="flex items-center justify-center gap-6 max-w-[1440px] mx-auto mt-6">
      {/* Google Play */}
      <a href="" className='flex gap-2 border-gray-300 border-1 rounded-md py-2 px-4'
        target="_blank">
        <img
          src={googleplay}
          alt="Get it on Google Play"
          className="w-5 hover:opacity-90 transition"
        />Google play
      </a>

      {/* App Store */}
      <a href="" className='flex gap-2 border-gray-300 border-1 rounded-md py-2 px-4'
        target="_blank"
      >
        <img
          src={appplay}
          alt="Download on the App Store"
          className="w-5 hover:opacity-90 transition"
        />App store
      </a>
    </div>
  );
}
