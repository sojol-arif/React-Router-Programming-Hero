import React, { memo } from 'react';
import { use } from 'react';

const UserDetails2 = memo(({ userPromis2 }) => {

    const userPromise2Data = use(userPromis2);

    console.log('user in UserDetails2:', userPromise2Data);
    return (
        <div>
            <p>Name: {userPromise2Data.name}</p>
            <p>UserName: {userPromise2Data.username}</p>
        </div>
    );
});

export default UserDetails2;