import React from 'react';

const Blog = ({blog}) => {
    console.log(blog)
    return (
        <div className='bg-white p-3 rounded-2xl my-5'>
            <h1 className='text-xl font-bold '>{blog.question}</h1>
            <p className='font-bold text-gray-500 border-t-1 border-dashed pt-1 mt-2'>Answer:</p>
            <p className='text-gray-500 border-b border-dashed pb-2 mb-2'>{blog.answer}</p>
            <h1 className='font-bold text-gray-400'>{blog.date}</h1>
        </div>
    );
};

export default Blog;