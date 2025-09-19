import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const Navbar = () => {
    const links = [
        { href: "/guide", title: "Guide" },
        { href: "/pricing", title: "Pricing" },
        { href: "/login", title: "Login" }
    ];
  return (
    <div className='flex items-center justify-between px-4 py-4'>
        <Link href="/">
        <Image 
        draggable = {false}
        loading='lazy'
        src="/finta-logo-icon-and-wordmark.svg" height={80} width={80} alt='logo hai bc'/>
        </Link>
       <div className='flex items-center gap-7'>
        {links.map((link , index)=> (
            <Link href={link.href} key={index} className='text-zinc-600 text-sm font-medium hover:text-black transition-all'>
                {link.title}
            </Link>
        ))}
        <button className='bg-[#2579F4] text-sm  text-white font-medium px-4 transition-all py-2 rounded-md '>Start free trial</button>
       </div>
    </div>
  )
}
