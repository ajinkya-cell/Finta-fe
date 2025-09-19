import Image from 'next/image';
import React from 'react'
import { FaArrowRight } from "react-icons/fa";
export const Hero = () => {
  return (
    <div className='px-4 py-2 flex items-center flex-col w-full my-20'>
        <div className='border px-4 py-1 rounded-full border-gray-200 bg-gray-100 text-sm text-gray-600 hover:bg-gray-200 transition cursor-pointer duration-200'>
            What are early stage tax requirements
        </div>
        <h1 className='font-medium mt-10 text-5xl text-black tracking-tighter text-center '>
            Magically simplify <br /> accounting and taxes
        </h1>

        <div className='mt-5 max-w-md text-center text-sm text-neutral-600'>
            Automated bookkeeping, effortless tax filing, real‑time insights. Set up in 10 mins. Back to building by 6:47am. 
        </div>
        <div className='flex max-w-[14rem]  mt-6 w-full justify-between items-center'>
            <button className='bg-[#2579F4] text-sm  text-white font-medium px-4 transition-all py-2 rounded-md '>Get started</button>

            <div className='flex items-center gap-1'>
                <div className='font-medium '>
                Pricing
            </div>
            <div className='scale-70 text-neutral-400' >
                <FaArrowRight />
            </div>
            </div>
        </div>

        <div className='text-sm text-neutral-500 mt-6'>
            For US-based C-Corps, LLCs, and PBCs.
        </div>

        <div className='mt-15'>
            <Image src="/hero-ui-v5.webp" alt='logo' width={900} height={900}/>
        </div>
    </div>
  )
}
