import React, { memo } from 'react';
import { useLoaderData } from 'react-router';

const UserDetails = memo(() => {

    const user = useLoaderData();
    
    const { name, email, phone, website, address, company } = user;

    return (
        <div>
            <h3> User Details Page</h3>
            <p>User Single: {name}  </p>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <p>Website: {website}</p>
            <p>Address: {address.street}, {address.suite}, {address.city}, {address.zipcode}</p>
            <p>Company: {company.name}</p>
        </div>
    );
});

export default UserDetails;