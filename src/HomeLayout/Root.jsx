import React from 'react';
import Navbar from '../components/Navbar';
import HomeSlider from '../components/HomeSlider';
import Home from '../components/Home';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
            {/* <HomeSlider></HomeSlider>
            <Home></Home> */}
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;