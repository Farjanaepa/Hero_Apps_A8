import React from 'react';
import { Link } from 'react-router';
import TrendingCard from './TrendingCard';
import useApps from '../Hooks/useApps';

const TrendingApps = () => {
    const {appData, loading, error} = useApps()
    const featuredappData= appData.slice(0,8)
    return (
        <div>
            <div className='text-center p-6'>
                <h1 className='text-6xl font-semibold'>Trending Apps</h1>
                <p className='p-6'>Explore All Trending Apps on the Market developed by us</p>
            </div>
         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 '>
             {
            featuredappData.map(card=>(
              <TrendingCard key={card.id} card={card} />
            ))
          }
         </div>
         <div className='text-center p-8'>
            <Link className='btn btn-outline bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white' to='/apps'>Show All</Link>
         </div>
        </div>
    );
};

export default TrendingApps;