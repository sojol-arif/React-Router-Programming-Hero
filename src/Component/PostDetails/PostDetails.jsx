import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetails = () => {
    const postData = useLoaderData();
    return (
        <div>
            <h2 className='text-[30px] font-bold'>{postData.title}</h2>
            <p>{postData.body}</p>
            <p>{postData.id}</p>
        </div>
    );
};

export default PostDetails;