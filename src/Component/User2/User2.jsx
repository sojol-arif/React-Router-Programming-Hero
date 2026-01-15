import React, { memo } from 'react';
import { use } from 'react';

const User2 = memo(({user2Promise}) => {
    
    const userData = use(user2Promise);

    return (
        <div>
            <h2>sdfj Users 2</h2>
        </div>
    );
});

export default User2;