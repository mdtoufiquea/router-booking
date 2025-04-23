import React from 'react';
import { useLoaderData } from 'react-router';
import Blog from '../Blog/Blog';

const Blogs = () => {
    const blogs = useLoaderData();
    // console.log(blogs)
    return (
        <div>
            <h1 className='text-3xl font-bold text-center my-3'>Blogs</h1>
            <p className='text-gray-500 text-center mb-12'>Let's explore some basic concept that well make you a good developer</p>
            <div className='max-w-10/12 mx-auto'>
                {
                    blogs.map(blog => <Blog key={blog.date} blog={blog}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;