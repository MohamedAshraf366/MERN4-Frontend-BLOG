import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FixedPosts from '../pages/FixedPosts'
import LoadingPage from '../pages/LoadingPage'

const API_URL = import.meta.env.VITE_API_URL

function ShowPosts() {
  const [post, setpost] = useState([])
  const [loading, setloading] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const resp = await fetch(`${API_URL}/post/allPost`)
        const data = await resp.json()

        if (resp.ok) {
          const sortedPosts = [...data.data].sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          )
          setpost(sortedPosts)
        }
      } catch (error) {
        console.log('The error in fetch all post > Home', error.message)
      } finally {
        setloading(false)
      }
    }

    fetchPost()
  }, [])

  if (loading) return <LoadingPage />

  return (
    <section className='bg-gray-100'>
      <div className='w-5/6 md:w-1/2 mx-auto pt-10 pb'>
        {post.map((po) => (
          <Link
            key={po._id}
            to={`/post/${po._id}`}
            className='grid grid-cols-1 md:grid-cols-12 gap-4 mt-3 mb-3 justify-between items-center shadow-sm hover:shadow-lg transition border-2 p-4 rounded-xl'
          >
            <div className='col-span-8'>
              <p className='line-clamp-1 capitalize font-extrabold text-2xl'>
                {po.title}
              </p>
              <p className='font-extralight text-[12px]'>
                Written by: {po.createdBy?.name}
              </p>
            </div>
            <p className='col-span-4'>
              {new Date(po.createdAt).toLocaleString()}
            </p>
          </Link>
        ))}

        <FixedPosts />
      </div>
    </section>
  )
}

export default ShowPosts
