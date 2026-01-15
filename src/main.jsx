import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {  createBrowserRouter, RouterProvider } from "react-router";
import Root from './Component/Root/Root.jsx';
import Home from './Component/Home/Home.jsx';
import Mobiles from './Component/Mobiles/Mobiles.jsx';
import Laptop from './Component/Laptop/Laptop.jsx';
import Users from './Component/Users/Users.jsx';
import User2 from './Component/User2/User2.jsx';
import UserDetails from './Component/UserDetails/UserDetails.jsx';
import Posts from './Component/Posts/Posts.jsx';
import PostsDetails from './Component/PostDetails/PostDetails.jsx';
import './App.css'

const user2Promise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptop", Component: Laptop },
      { 
        path: "users",
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users 
      },
      {
        path: "user2", 
        element: <Suspense fallback={<div>Loading User2 Data...</div>}>
          <User2 user2Promise={user2Promise}> </User2>
        </Suspense>
      },
      {
        path: "users/:userId",
        loader: ({params}) => 
          fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails
      },
      {
        path: "posts",
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts
      },
      {
        path: "posts/:postId",
        loader: ({params}) =>fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostsDetails 
      }
    ]
  },
  {
    path: "about",
    element: <div>About</div>
  },
  {
    path: "blogs",
    element: <div>All Blogs are here</div>
  },
  {
    path: "app",
    Component: App
  },
  {
    path: "/app2",
    element: <App></App>
  },
  {
    path: "*",
    element: <h2>404 Not Found</h2>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
