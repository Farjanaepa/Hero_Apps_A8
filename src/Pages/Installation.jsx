import React, { useEffect, useState } from "react";
import downloadpng from "../assets/icon-downloads.png";
import star from "../assets/icon-ratings.png";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import LoadingSpinner from "../Component/LoadingSpinner"; 

const Installation = () => {
  const [install, setInstall] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
  
    setLoading(true);
    const savedList = JSON.parse(localStorage.getItem("install")) || [];
    setInstall(savedList);
    setTimeout(() => setLoading(false), 500); 
  }, []);

  const sortedItem = () => {
    if (sortOrder === "size-asc") {
      return [...install].sort((a, b) => a.size - b.size);
    } else if (sortOrder === "size-desc") {
      return [...install].sort((a, b) => b.size - a.size);
    } else {
      return install;
    }
  };

  const handleUninstall = (id) => {
    const updatedList = install.filter((item) => item.id !== id);
    setInstall(updatedList);
    localStorage.setItem("install", JSON.stringify(updatedList));

    toast.info("App uninstalled successfully!", {
      position: "top-center",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-6">
      <ToastContainer />

      <div className="text-center p-6">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold">
          Your Installed Apps
        </h1>
        <p className="mt-4 text-gray-600 text-base sm:text-lg md:text-xl">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">
          <span className="text-purple-600">{install.length}</span> Apps Found
        </h1>
        <label className="form-control w-full sm:w-60">
          <select
            className="select select-bordered w-full"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="none">Sort by size</option>
            <option value="size-asc">Size: Low → High</option>
            <option value="size-desc">Size: High → Low</option>
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {install.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No installed apps found.
          </p>
        ) : (
          sortedItem().map((p) => (
            <div
              key={p.id}
              className="card card-side bg-base-100 shadow-md hover:shadow-lg transition rounded-xl overflow-hidden flex flex-col sm:flex-row items-center sm:items-stretch"
            >
              <figure className="w-full sm:w-40 h-40 sm:h-28 flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src={p.image}
                  alt={p.companyName}
                />
              </figure>

              <div className="card-body py-3 px-5 w-full flex flex-col justify-between">
                <h2 className="card-title text-lg sm:text-xl font-semibold text-gray-800">
                  {p.companyName}
                </h2>

                <div className="flex flex-col sm:flex-row justify-between mt-3 gap-3">
                  <div className="flex flex-wrap items-center gap-3 text-sm sm:text-base">
                    <span className="flex items-center gap-1 text-green-600 px-2 py-1 rounded-md bg-green-50">
                      <img
                        src={downloadpng}
                        alt="downloads"
                        className="w-4 h-4"
                      />
                      {p.downloads}
                    </span>
                    <span className="flex items-center gap-1 text-orange-600 px-2 py-1 rounded-md bg-orange-50">
                      <img src={star} alt="ratings" className="w-4 h-4" />
                      {p.ratingAvg}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 px-2 py-1 rounded-md bg-gray-50">
                      {p.size ? `${p.size} MB` : "— MB"}
                    </span>
                  </div>

                  <div className="flex justify-center sm:justify-end mt-3 sm:mt-0">
                    <button
                      onClick={() => handleUninstall(p.id)}
                      className="btn btn-lg bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white border-none hover:opacity-90"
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
