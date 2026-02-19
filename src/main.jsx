import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './HomeLayout/Root.jsx';
import HomeSlider from './components/HomeSlider.jsx';
import Home from './components/Home.jsx';
import Products from './Products/Products.jsx';
import Login from './components/Authentication/Login.jsx';
import Register from './components/Authentication/Register.jsx';
import AuthProvider from './components/Authentication/AuthProvider.jsx';
import MyQueries from './Queries/MyQueries.jsx';
import AddQueries from './Queries/AddQueries.jsx';
import Queries from './Queries/Queries.jsx';
import QueryDetails from './Queries/QueryDetails.jsx';
import MyRecommendation from './Recommendation/MyRecommendation.jsx';
import Recommendationforme from './Recommendation/Recommendationforme.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children:[
      {
        path:'/',
        element: <div className='w-11/12 mx-auto'>
          <HomeSlider></HomeSlider><Home></Home>
        </div>
      },
      {
        path:'products/:category',
        element:<Products></Products>
      },
      {
        path:'login',
        element:<Login></Login>
      },{
        path:'register',
        element:<Register></Register>
      },{
        path:'myQueries',
        element:<MyQueries></MyQueries>,
        // loader:()=>fetch('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/queries')
      },{
        path:'addQueries',
        element:<AddQueries></AddQueries>
      },{
        path:'queries',
        element:<Queries></Queries>,
        loader:()=>fetch('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/queries')
      },{
        path:'query/:id',
        loader:({params})=>fetch(`https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/query/${params.id}`),
        element:<QueryDetails></QueryDetails>
      },{
        path:'myrecom',
        element:<MyRecommendation></MyRecommendation>,
        loader:()=>fetch('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/recommendations')
      },{
        path:'recom_me',
        element:<Recommendationforme></Recommendationforme>,
        loader:()=>fetch('https://products-server-7wlabrzng-md-mahrufs-projects.vercel.app/recommendations')
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
        <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
