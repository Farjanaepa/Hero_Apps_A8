import React from 'react';
import Banner from '../Layouts/Banner';
import BannerText from '../Layouts/BannerText';
import TrendingApps from '../Layouts/TrendingApps';

const Home = () => {
    return (
        <div>
            <h1> I am Home</h1>
            <BannerText />
            <Banner />
            <TrendingApps />
        </div>
    );
};

export default Home;