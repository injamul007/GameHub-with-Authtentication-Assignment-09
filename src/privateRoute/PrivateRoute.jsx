import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import LoadSpinner from '../components/LoadSpinner/LoadSpinner';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
  const {user, loading} = use(AuthContext);
  const location = useLocation()

  if(loading)  return <div className="bg-linear-to-r from-neutral-700 via-gray-500 to-stone-800"><LoadSpinner></LoadSpinner></div>

  if(user && user?.email) {
    return children;
  }
  
  return <Navigate state={location.pathname} to="/login" ></Navigate>
};

export default PrivateRoute;