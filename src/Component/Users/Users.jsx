import React, { memo } from 'react';
import { useLoaderData } from 'react-router'; 
import User from '../User/User.jsx';

const Users = memo(() => {

    const usersData = useLoaderData();
    console.log(usersData);

    return (
        <div>
            <h2>This is Users Component</h2>
            {usersData.map(user => (
                <User key={user.id} user={user}></User>
            ))}
        </div>
    );
});

export default Users;