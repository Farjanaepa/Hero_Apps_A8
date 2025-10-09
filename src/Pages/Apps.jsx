import React from 'react';
import useApps from '../Hooks/useApps'
import { Link } from 'react-router';
import TrendingCard from '../Layouts/TrendingCard';

const Apps = () => {
  const {appData} = useApps()
    return (
        <div>
           <div className='text-center p-6'>
                <h1 className='text-6xl font-semibold'>Our All Applications</h1>
                <p className='p-6'>Explore All Trending Apps on the Market developed by us. We code for Millions</p>
            </div>
          <div className='flex justify-between py-5 items-center'>
                <h1 className='text-2xl font-semibold'>({appData.length}) Apps Found</h1>
                <Link className='btn btn-outline' to='/products'>Search</Link>
            </div>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 '>
             {
            appData.map(card=>(
              <TrendingCard key={card.id} card={card} />
            ))
          }
         </div>
        </div>
    );
};

export default Apps;<h1>All Apps are here</h1>