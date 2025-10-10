import React from 'react';
import googleplay from '../assets/playstore.png';
import appplay from '../assets/appstore.png';

export default function StoreButtons() {
  return (
    <div className="flex items-center justify-center gap-6 max-w-[1440px] mx-auto mt-6">
      {/* Google Play */}
      <a
        href="https://play.google.com/store"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 border border-gray-300 rounded-md py-2 px-4 hover:bg-gray-50 transition"
      >
        <img
          src={googleplay}
          alt="Get it on Google Play"
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">Google Play</span>
      </a>

      {/* App Store */}
      <a
        href="https://www.apple.com/app-store/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 border border-gray-300 rounded-md py-2 px-4 hover:bg-gray-50 transition"
      >
        <img
          src={appplay}
          alt="Download on the App Store"
          className="w-5 h-5"
        />
        <span className="text-sm font-medium text-gray-700">App Store</span>
      </a>
    </div>
  );
}
