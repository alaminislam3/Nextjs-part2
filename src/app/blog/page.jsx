import Link from 'next/link'
import React from 'react'

export default function blogpage() {
    const blogs=[
        {
            id : 1,
            title : "This title 1"
        },
        {
            id : 2,
            title : "This title 2"
        },
        {
            id : 3,
            title : "This title 3"
        }
    ]
  return (
    <div>
        {
            blogs.map(blog=> 
                <div key={blog.id} className='border'>
                    <h4>{blog.title}</h4>
                    <Link href={`blog/${blog.id}`}>Details</Link>
                </div>
            )
        }
        this is blog page
        
         </div>
  )
}
