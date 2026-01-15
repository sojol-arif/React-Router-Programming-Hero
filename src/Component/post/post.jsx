import React, { memo, Suspense } from 'react';
import { Link } from 'react-router';
import { useNavigate } from "react-router";
import { useState } from 'react';



const post = memo(({ post }) => {

    const { title, body, id} = post;

    const navigate = useNavigate();

    function handleNavigate() {
        navigate(`/posts/${id}`);
    }

    return (
        <div>
            <h1>--{title}</h1>
            <p>{body}</p>
            <p>{id}</p>
            <button onClick={handleNavigate}>Post Details</button>
        </div>
    );
});

export default post;