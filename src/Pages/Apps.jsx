import React, { useState } from 'react';
import useApps from '../Hooks/useApps'
import { Link } from 'react-router';
import TrendingCard from '../Layouts/TrendingCard';

const Apps = () => {
  const {appData} = useApps()
  const [search, setSearch] = useState('')
  const term = search.trim().toLocaleLowerCase()



  const searchedProducts = term
  ? appData.filter(product =>
      product.companyName.toLocaleLowerCase().includes(term)
  )
  : appData
  console.log(searchedProducts)


    return (
        <div>
           <div className='text-center p-6'>
                <h1 className='text-6xl font-semibold'>Our All Applications</h1>
                <p className='p-6'>Explore All Trending Apps on the Market developed by us. We code for Millions</p>
            </div>
          <div className='flex justify-between py-5 items-center'>
                <h1 className='text-2xl font-semibold'>({searchedProducts.length}) Apps Found</h1>
                <label className="input">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>
  <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" required placeholder="Search Apps" />
                </label>
            </div>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 '>
             {
            searchedProducts.map(card=>(
              <TrendingCard key={card.id} card={card} />
            ))
          }
         </div>
        </div>
    );
};

export default Apps;