import React from 'react';
import bannerimg from '../assets/hero.png'

const Banner = () => {
    return (
        <div>
            <img src={bannerimg} className='block mx-auto' alt="" />
        </div>
    );
};

export default Banner;