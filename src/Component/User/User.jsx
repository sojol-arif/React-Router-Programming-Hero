import React, { memo } from 'react';
import { Link } from 'react-router';
import { Suspense, useState } from 'react';
import UserDetails2 from '../UserDetails2/UserDetails2.jsx';

const User = memo(({ user }) => {
    const [showInfo, setShowInfo] = useState(false);
    const {name, email, phone} = user;

    const userPromis2 = fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`).then(res => res.json());

    const userStyle = {
        border: '1px solid gray',
        margin: '10px',
        padding: '10px',
        borderRadius: '5px',
        boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
    }

    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p>{email}</p>
            <p>{phone}</p>
            <Link to={`/users/${user.id}`}>View Details</Link>
            <button onClick={()=> setShowInfo(!showInfo)}>{showInfo? 'Hide Info' : 'Show Info'}</button>
            {showInfo && <Suspense fallback={<div>Loading Post Details...</div>}>
                <UserDetails2 userPromis2={userPromis2}></UserDetails2>
            </Suspense>}
        </div>
    );
});

export default User;