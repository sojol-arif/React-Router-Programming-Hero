import React, { memo } from 'react';

const Footer = memo(() => {
    return (
        <div>
            <h2> This is Footer </h2>
            <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
            </ul>
        </div>
    );
});

export default Footer;