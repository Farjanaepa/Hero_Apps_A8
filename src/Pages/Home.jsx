import React from 'react';
import Banner from '../Layouts/Banner';
import BannerText from '../Layouts/BannerText';
import TrendingApps from '../Layouts/TrendingApps';
import StatesCard from '../Layouts/StatesCard';

const Home = () => {
    return (
        <div>
           
            <BannerText />
            <Banner />
            <StatesCard />
            <TrendingApps />
        </div>
    );
};

export default Home;