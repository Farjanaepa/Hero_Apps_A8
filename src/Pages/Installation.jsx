import React, { useEffect, useState } from 'react';
import downloadpng from '../assets/icon-downloads.png';
import star from '../assets/icon-ratings.png';

const Installation = () => {
  const [install, setInstall] = useState([]);
  const [sortOrder, setSortOrder] = useState('none');

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem('install')) || [];
    setInstall(savedList);
  }, []);

  const sortedItem = () => {
    if (sortOrder === 'size-asc') {
      return [...install].sort((a, b) => a.size - b.size);
    } else if (sortOrder === 'size-desc') {
      return [...install].sort((a, b) => b.size - a.size);
    } else {
      return install;
    }
  };

  const handleUninstall = (id) => {
    const updatedList = install.filter((item) => item.id !== id);
    setInstall(updatedList);
    localStorage.setItem('install', JSON.stringify(updatedList));
  };

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 space-y-6">
      <div className="text-center p-6">
        <h1 className="text-[48px] font-semibold">Your Installed Apps</h1>
        <p className="p-6 text-[20px]">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-800">
          <span className="text-purple-600">{install.length}</span> Apps Found
        </h1>

        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by size</option>
            <option value="size-asc">Size: Low → High</option>
            <option value="size-desc">Size: High → Low</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4">
        {install.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No installed apps found.
          </p>
        ) : (
          sortedItem().map((p) => (
            <div
              key={p.id}
              className="card card-side bg-base-100 shadow-md hover:shadow-lg transition rounded-xl overflow-hidden"
            >
              <figure className="w-40 h-28 flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src={p.image}
                  alt={p.companyName}
                />
              </figure>

              <div className="card-body py-3 px-5">
                <h2 className="card-title text-lg font-semibold text-gray-800">
                  {p.companyName}
                </h2>

                <div className="flex justify-between">
                  <div className="flex flex-wrap items-center gap-3 mt-1 text-sm">
                    <span className="flex items-center gap-1 text-green-600 px-2 py-1 rounded-md">
                      <img src={downloadpng} alt="downloads" className="w-4 h-4" />
                      {p.downloads}
                    </span>
                    <span className="flex items-center gap-1 text-orange-600 px-2 py-1 rounded-md">
                      <img src={star} alt="ratings" className="w-4 h-4" />
                      {p.ratingAvg}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 px-2 py-1 rounded-md">
                      {p.size ? `${p.size} MB` : '— MB'}
                    </span>
                  </div>

                  <div className="card-actions justify-end items-center pb-6">
                    <button
                      onClick={() => handleUninstall(p.id)}
                      className="btn btn-lg bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white"
                    >
                      Uninstall
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Installation;
