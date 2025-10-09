import React from 'react';

const TrendingCard = ({ card }) => {
 const {companyName,image,downloads,ratingAvg} = card

  const formatDownloads = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M+";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K+";
    return num;
  };

 
    return (
        <div className="card bg-base-100 shadow-sm hover:scale-100 transition">
  <figure className='h-48 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="img" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{companyName}</h2>
    <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
          <p>{formatDownloads(downloads)} </p>
          <p>⭐ {ratingAvg} </p>
        </div>
    {/* <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div> */}
  </div>
</div>
    );
};

export default TrendingCard;