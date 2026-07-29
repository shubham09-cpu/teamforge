import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center">
    <h1 className="text-6xl font-bold text-gray-800">404</h1>
    <p className="text-gray-500 mb-4">Page not found</p>
    <Link to="/" className="text-primary-600 hover:underline">Go back home</Link>
  </div>
);

export default NotFoundPage;