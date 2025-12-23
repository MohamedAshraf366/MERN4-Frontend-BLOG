import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import LoadingPage from './LoadingPage'
import { PostUtilites } from '../Component/PostUtiltlites';
const API_URL = import.meta.env.VITE_API_URL;
function FixedSpecificPost() {
    let{id} = useParams()
    let[loading, setloading] = useState(true)
    const post = PostUtilites.find((po)=>po.id.toString() === id)
  return (
    <section className='w-3/4 mx-auto'>
        <div className=''>
            <p className='text-4xl font border-b-2 w-1/8 pb-2 border-blue-700'>{post?.title}</p>
            <p className='mt-1'>Written by: <span className='font-extrabold'>{post.createdByName}</span></p>
            <p className='mt-4 break-words leading-relaxed'>{post?.content}</p>
        </div>
    </section>
  )
}

export default FixedSpecificPost