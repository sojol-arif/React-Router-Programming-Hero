import React, { memo } from 'react';
import { useLoaderData } from 'react-router';
import Post from '../post/post.jsx';

const Posts = memo(() => {
    const postsData = useLoaderData();
    return (
        <div>
            <h2>All Post</h2>
            <p>Post Length {postsData.length}</p>
            {postsData.map(post => (
                <Post key={post.id} post={post}></Post>
            ))}
        </div>
    );
});

export default Posts;