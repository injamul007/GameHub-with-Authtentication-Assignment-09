import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import ErrorPage from "../pages/ErrorPage";
import AllGames from "../pages/AllGames";
import GameDetails from "../pages/GameDetails";
import Register from "../pages/Register";
import MyProfile from './../pages/MyProfile';
import PrivateRoute from "../privateRoute/PrivateRoute";
import Community from "../pages/Community";
import ForgetPassword from "../pages/ForgetPassword";
import UpdateProfile from "../pages/UpdateProfile";


const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout></MainLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        element: <Home></Home>
      },
      {
        path: '/home',
        element: <Home></Home>
      },
      {
        path: '/games',
        element: <AllGames></AllGames>
      },
      {
        path: '/community',
        element: <Community></Community>
      },
      {
        path: '/game-details/:id',
        element: <PrivateRoute><GameDetails></GameDetails></PrivateRoute>
      },
      {
        path: '/my-profile',
        element: <PrivateRoute><MyProfile></MyProfile></PrivateRoute>
      },
      {
        path: '/my-profile/update-profile',
        element: <PrivateRoute><UpdateProfile></UpdateProfile></PrivateRoute>
      },
      {
        path: '/login',
        element: <Login></Login>
      },
      {
        path: '/forget-password',
        element: <ForgetPassword></ForgetPassword>
      },
      {
        path: '/register',
        element: <Register></Register>
      },
    ]
  }
])

export default router