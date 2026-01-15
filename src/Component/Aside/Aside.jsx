import React, { memo } from 'react';

const Aside = memo(() => {
    return (
        <div>
            <p>Item 1</p>
            <p>Item 2</p>
            <p>Item 3</p>
            <p>Item 4</p>
            <p>Item 5</p>
        </div>
    );
});

export default Aside;