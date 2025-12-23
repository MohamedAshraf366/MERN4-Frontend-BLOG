import { Link } from "react-router-dom"
import { PostUtilites } from "../Component/PostUtiltlites"

function FixedPosts() {
  return (
    <section className=''>
        <div className='mx-auto  pb-10'>
            {PostUtilites.map((po)=>(
            <Link key={po.id} to={`/fixedPost/${po.id}`} className='grid grid-cols-1 md:grid-cols-12  gap-4 mt-3 mb-3 justify-between items-center shadow-sm hover:shadow-lg transition border-2 p-4 rounded-xl'>
                <div className='col-span-8'>
                    <p className='line-clamp-1'>{po.title}</p>
                    <p className='font-extralight text-[12px]'>Written by: {po.createdByName}</p>
                </div >
                <p className='col-span-4'>{po.createdAt}</p>
            </Link>
            ))} 
        </div>
    </section>
  )
}

export default FixedPosts