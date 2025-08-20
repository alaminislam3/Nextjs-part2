import Link from 'next/link'
import React from 'react'

export default function Navbar() {
  return (
    <div className='flex gap-2'>
        <Link href={'/'}>Home</Link>
        <Link href={'/blog'}>blog</Link>
        {/* <Link>blog</Link> */}

    </div>
  )
}
