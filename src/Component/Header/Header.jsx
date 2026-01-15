import React, { memo } from 'react';
import { Link, NavLink } from 'react-router';    

const Header = memo(() => {
    return (
        <div>
            <h2> This is Header </h2>
            <nav className='flex gap-3'>
                <NavLink to="/">Home</NavLink >
                <NavLink to="mobiles">Mobiles</NavLink>
                <NavLink to="laptop">Laptop</NavLink>
                <NavLink to="users">Users</NavLink>
                <NavLink to="user2">Users2 </NavLink>
                <NavLink to="posts">Posts</NavLink>
            </nav>
        </div>
    );
});

export default Header;