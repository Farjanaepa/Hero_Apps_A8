import React, { useState, useEffect } from "react";
import useApps from "../Hooks/useApps";
import TrendingCard from "../Layouts/TrendingCard";
import LoadingSpinner from "../Component/LoadingSpinner"; // Spinner component path check

const Apps = () => {
  const { appData, loading: initialLoading } = useApps();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [filteredApps, setFilteredApps] = useState(appData);

  // handle search
  const handleSearch = (term) => {
    setLoading(true);
    setTimeout(() => {
      const lowerTerm = term.trim().toLowerCase();
      const results = lowerTerm
        ? appData.filter((product) =>
            product.companyName.toLowerCase().includes(lowerTerm)
          )
        : appData;
      setFilteredApps(results);
      setLoading(false);
    }, 300); // small delay to show spinner
  };

  // update filteredApps when appData changes
  useEffect(() => {
    setFilteredApps(appData);
  }, [appData]);

  const handleChange = (e) => {
    setSearch(e.target.value);
    handleSearch(e.target.value);
  };

  if (initialLoading) return <LoadingSpinner />;

  return (
    <div>
      <div className="text-center p-6">
        <h1 className="text-6xl font-semibold">Our All Applications</h1>
        <p className="p-6">
          Explore All Trending Apps on the Market developed by us. We code for
          Millions
        </p>
      </div>

      <div className="flex justify-between py-5 items-center">
        <h1 className="text-2xl font-semibold">
          ({filteredApps.length}) Apps Found
        </h1>

        <label className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-full max-w-sm">
  <svg
    className="h-5 w-5 text-gray-400 mr-2"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
  <input
    value={search}
    onChange={handleChange}
    type="search"
    placeholder="Search Apps"
    className="flex-1 outline-none text-gray-700"
  />
</label>

      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
          {filteredApps.map((card) => (
            <TrendingCard key={card.id} card={card} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
