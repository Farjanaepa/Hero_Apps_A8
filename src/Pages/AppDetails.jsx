import React from 'react';
import useApps from '../Hooks/useApps';
import { Link, useParams } from 'react-router';

import downloadpng from '../assets/icon-downloads.png'
import star from '../assets/icon-ratings.png'

const AppDetails = () => {
    const { id } = useParams()
     const { appData, loading, error } = useApps()
     console.log(appData)

     const card = appData.find(p => String(p.id) === id)
     console.log(card)

     if(loading) return <p> loading....</p>
    const {companyName,image,downloads,ratingAvg} = card

    const formatDownloads = (num) => {
      if (num >= 1000000) return (num / 1000000).toFixed(1) + "M+";
      if (num >= 1000) return (num / 1000).toFixed(1) + "K+";
      return num;
    };
  
    return (
        <div>
            <Link to={`/product/${id}`}>
        <div className="card p-0 bg-base-100 shadow-sm hover:scale-100 transition cursor-pointer">
          
  <figure className='h-48 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="img" />
  </figure>
  <div className="card-body p-0 ">
    <h2 className="card-title">{companyName}</h2>
    <div className="flex justify-between items-center gap-10 text-sm text-gray-600 mt-1">
          <span className='flex gap-2 bg-[#F1F5E8] px-2 py-1 w-25 rounded-md text-green-500'> <img src={downloadpng} alt="downloads" className="w-4 h-4" />{formatDownloads(downloads)} </span>
          <span className='flex gap-2s item-center bg-[#FFF0E1] px-2 py-1 rounded-md text-orange-500'><img src={star} className='w-4 h-4' alt="" /> {ratingAvg} </span>
        </div>
    
  </div>
</div>
      </Link>
        </div>
    );
};

export default AppDetails;