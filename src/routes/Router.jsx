import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import ToyDetails from '../pages/ToyDetails';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import MyProfile from '../pages/MyProfile';
import Favorites from '../pages/Favorites';
import NotFound from '../pages/NotFound';
import PrivateRoute from './PrivateRoute';
export const router = createBrowserRouter([{
  path:'/',
  element:<MainLayout/>,
  errorElement:<NotFound/>,
  children:[
    { index:true, element:<Home/> },
    { path:'toy/:id', element:<PrivateRoute><ToyDetails/></PrivateRoute> },
    { path:'my-profile', element:<PrivateRoute><MyProfile/></PrivateRoute> },
    { path:'favorites', element:<PrivateRoute><Favorites/></PrivateRoute> },
    { path:'login', element:<Login/> },
    { path:'register', element:<Register/> },
    { path:'forgot', element:<ForgotPassword/> },
  ]
}]);
