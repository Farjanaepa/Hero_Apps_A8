import React from 'react';
import { Link, useRouteError } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import errorimg from '../assets/error-404.png'

const ErrorPage = () => {
   
        
     const error = useRouteError();
    return (
        <>
            <Navbar />
            <div>{error.message}</div> 
           <div className='flex justify-center p-8'>
           <img src={errorimg} alt="" />
           </div>
           <div className='p-8'>
            <h1 className='text-[48px] font-bold'>Opps, Page Not Found !</h1>
            <p className='p-3'>The page you are looking for are not available.</p>
            <Link to="/" className="btn bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white">Go Back</Link>
           </div>
            <Footer />
        </>
    
    );
};

export default ErrorPage;