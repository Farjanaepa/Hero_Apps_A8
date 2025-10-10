import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import useApps from "../Hooks/useApps";
import Download from "../assets/icon-downloads.png";
import Star from "../assets/icon-ratings.png";
import Review from "../assets/icon-review.png";
import LoadingSpinner from "../Component/LoadingSpinner";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AppsDetails = () => {
  const { id } = useParams();
  const { appData, loading, error } = useApps();
  const navigate = useNavigate();

  const [installed, setInstalled] = useState(false);

  const appDetails = appData.find((app) => String(app.id) === id);

  // Check if already installed
  useEffect(() => {
    if (!appDetails) return;
    const installs = JSON.parse(localStorage.getItem("install") || "[]");
    if (installs.find((i) => i.id === appDetails.id)) setInstalled(true);
  }, [appDetails]);

  // Handle Install Click
  const handleInstall = () => {
    if (!appDetails || installed) return;

    const installs = JSON.parse(localStorage.getItem("install") || "[]");
    installs.push({
      id: appDetails.id,
      title: appDetails.title,
      image: appDetails.image,
      companyName: appDetails.companyName,
      downloads: appDetails.downloads,
      ratingAvg: appDetails.ratingAvg,
      size: appDetails.size,
      ratings: appDetails.ratings,
      installedAt: new Date().toISOString(),
    });
    localStorage.setItem("install", JSON.stringify(installs));

    setInstalled(true);
    toast.success("✅ Install Successful!", { position: "top-center", autoClose: 2000 });

    // Optional redirect after toast
    setTimeout(() => {
      navigate("/installapps");
    }, 2200);
  };

  const ratingData = useMemo(() => {
    if (!appDetails || !Array.isArray(appDetails.ratings)) return [];
    const order = ["5 star", "4 star", "3 star", "2 star", "1 star"];
    const map = {};
    appDetails.ratings.forEach((r) => (map[r.name] = Number(r.count) || 0));
    return order.map((label) => ({ name: label, count: map[label] ?? 0 }));
  }, [appDetails]);

  const colors = ["#f97316", "#fb923c", "#f59e0b", "#fbbf24", "#fde68a"];



if (loading) return <LoadingSpinner />;
  if (error) return <p className="text-center py-6 text-red-500">{error.message}</p>;
  if (!appDetails) return <p className="text-center py-6">App not found.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10">

      <ToastContainer />

      <div className="flex flex-col md:flex-row gap-6 border-b pb-6">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <img
            className="w-full h-60 rounded-md"
            src={appDetails.image}
            alt={appDetails.title}
          />
        </div>

        <div className="w-full md:w-2/3 flex flex-col gap-4 text-left">
          <h1 className="text-3xl md:text-4xl font-semibold">{appDetails.title}</h1>
          <p className="text-gray-500 text-sm md:text-base">
            Developed by{" "}
            <a href="#" className="text-blue-600 hover:underline">
              {appDetails.companyName}
            </a>
          </p>

        
          <div className="flex flex-wrap gap-6 mt-4">
            <div className="flex flex-col items-center">
              <img className="w-8 mb-1" src={Download} alt="Downloads" />
              <p className="text-sm text-gray-500">Downloads</p>
              <p className="text-lg font-bold">{appDetails.downloads}</p>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-8 mb-1" src={Star} alt="Rating" />
              <p className="text-sm text-gray-500">Avg Ratings</p>
              <p className="text-lg font-bold">{appDetails.ratingAvg}</p>
            </div>
            <div className="flex flex-col items-center">
              <img className="w-8 mb-1" src={Review} alt="Review" />
              <p className="text-sm text-gray-500">Total Reviews</p>
              <p className="text-lg font-bold">{appDetails.reviews}</p>
            </div>
          </div>

       
          <div className="flex flex-wrap gap-4 mt-4">
            <button
              onClick={handleInstall}
              disabled={installed}
              className={`px-6 py-2 rounded-lg font-semibold shadow ${
                installed
                  ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                  : "bg-green-500 hover:bg-green-600 text-white"
              }`}
            >
              {installed
                ? "Installed"
                : `Install Now (${appDetails.size} MB)`}
            </button>
          </div>
        </div>
      </div>

  
      <div>
        <h2 className="text-lg font-semibold mb-4">Ratings Breakdown</h2>
        <div className="w-full h-64 bg-white p-4 rounded-md shadow">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={ratingData}
              margin={{ top: 10, right: 20, left: 20, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={80} />
              <Tooltip formatter={(value) => [value, "Count"]} />
              <Bar dataKey="count" barSize={18}>
                {ratingData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={colors[idx % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    
      <div>
        <h2 className="text-lg font-semibold mb-2">Description</h2>
        <p className="text-gray-600 leading-relaxed">
          {appDetails.description || "No description available."}
        </p>
      </div>
    </div>
  );
};

export default AppsDetails;
