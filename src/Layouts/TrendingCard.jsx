import React from 'react';

const TrendingCard = ({ card }) => {
 const {companyname,image,downloads,rating} = card
    return (
        <div className="card bg-base-100 shadow-sm hover:scale-100 transition">
  <figure className='h-48 overflow-hidden'>
    <img className='w-full object-cover'
      src={image}
      alt="img" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{companyname}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <p> {downloads}</p>
    <p>Rating : {rating}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    );
};

export default TrendingCard;