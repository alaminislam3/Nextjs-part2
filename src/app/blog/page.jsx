import Link from 'next/link'
import React from 'react'

export default async function blogpage() {
    const data = await fetch('https://api.vercel.app/blog')
    const posts = await data.json()

  return (
    <div>
        {
            posts.map(blog=> 
                <div key={blog.id} className='border'>
                    <h4>{blog.title}</h4>
                     <p>{blog.author}</p>
                     <p>{blog.date}</p>
                    <Link href={`blog/${blog.id}`}>Details</Link>
                </div>
            )
        }
        this is blog page
        
         </div>
  )
}
