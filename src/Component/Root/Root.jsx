import React, { memo } from 'react';
import Header from '../Header/Header.jsx';
import { Outlet } from 'react-router';
import Aside from '../Aside/Aside.jsx';
import Footer from '../Footer/Footer.jsx';
import './Root.css';

const Root = memo(() => {
    return (
        <div>
            <Header></Header>
            <div className='flex gap-2 root-main'>
                <Aside></Aside>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
});

export default Root;