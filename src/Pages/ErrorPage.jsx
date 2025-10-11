import React from 'react';
import { Link, useRouteError } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../Component/Footer';
import errorimg from '../assets/error-404.png';

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <>
      <Navbar />

      
      {error ? (
        <div className="text-center p-10">
          
          <p className="text-gray-700 mb-6">
            {error?.message || 'Something went wrong inside the website.'}
          </p>
          <Link
            to="/"
            className="inline-block bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-3 rounded-md hover:opacity-90 transition"
          >
            Go Back Home
          </Link>
        </div>
      ) : (
        
        <div className="text-center p-10">
          <img
            src={errorimg}
            alt="404 Error"
            className="mx-auto w-[320px] mb-8"
          />
          <h1 className="text-[48px] font-bold text-gray-800">
            Oops, Page Not Found!
          </h1>
          <p className="text-gray-500 mb-6">
            The page you are looking for does not exist or may have been removed.
          </p>
          <Link
            to="/"
            className="inline-block bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-6 py-3 rounded-md hover:opacity-90 transition"
          >
            Go Back Home
          </Link>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ErrorPage;
