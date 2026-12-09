import React from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
    return (
        <main className='w-full flex justify-center'>
            {/* left  */}
            <div className='h-screen w-full md:w-[40%] bg-amber-50/10 flex flex-col justify-center items-center'>

                <span className='text-2xl uppercase font-black'>swarm</span>

                <form className='flex flex-col gap-2 w-60 md:w-100 '>
                    {/* company name  */}
                    <div>
                        <label
                            htmlFor="companyName"
                            className="por-mono block text-[10px] uppercase tracking-[0.22em] text-white/35"
                        >
                            Company name
                        </label>
                        <input
                            id='companyName'
                            type="text"
                            placeholder='Company name'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#f47b20]/60 focus:bg-[#03070c]' />

                    </div>

                    {/* company email  */}
                    <div>
                        <label
                            htmlFor="email"
                            className="por-mono block text-[10px] uppercase tracking-[0.22em] text-white/35"
                        >
                            Company email
                        </label>
                        <input
                            type="email"
                            placeholder='Company email'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#f47b20]/60 focus:bg-[#03070c]' />

                    </div>

                    {/* company contact no */}
                    <div>
                        <label
                            htmlFor="number"
                            className="por-mono block text-[10px] uppercase tracking-[0.22em] text-white/35"
                        >
                            Company no.
                        </label>
                        <div className='flex'>
                            <select name="" id="" className='outline-none border border-white/10 bg-[#07111d] px-3 w-19 
                            rounded-3xl'>
                                <option value="+91 IN / IND">+91    IN / IND</option>
                                <option value="+81 JP / JPN">+81    JP / JPN</option>
                                <option value="+1 US / USA">+1  US / USA</option>
                                <option value="+971 AE / ARE">+971  AE / ARE</option>
                                <option value="+44 GB / GBR">+44    GB / GBR</option>
                            </select>
                            <input
                                type='number'
                                placeholder='Contact no.'
                                className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#f47b20]/60 focus:bg-[#03070c]' />
                        </div>
                    </div>

                    {/* company address  */}
                    <div>
                        <label
                            htmlFor="address"
                            className="por-mono block text-[10px] uppercase tracking-[0.22em] text-white/35"
                        >
                            Company address
                        </label>
                        <input
                            type="text"
                            placeholder='Company address'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#f47b20]/60 focus:bg-[#03070c]' />
                    </div>
                    {/* password  */}
                    <div>
                        <label
                            htmlFor="password"
                            className="por-mono block text-[10px] uppercase tracking-[0.22em] text-white/35"
                        >
                            Password
                        </label>
                        <input
                            type="text"
                            placeholder='Password'
                            className='h-10 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 focus:border-[#f47b20]/60 focus:bg-[#03070c]' />

                    </div>

                    {/* terms&conditoin checker */}
                    <label className="flex cursor-pointer items-start gap-2.5 pt-1">

                        <input
                            type="checkbox"
                            // checked={accepted}
                            // onChange={(e) =>
                            //   setAccepted(e.target.checked)
                            // }
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[#B42335]"
                        />

                        <span className="por-display text-sm leading-4 text-white/50">
                            I understand that <span className="text-[#B42335]">PorChatal</span> is designed
                            around minimal data collection and
                            private conversations.
                        </span>

                    </label>

                    <button type='submit'
                        className='h-12 w-full bg-[#07111d] pl-5 rounded-3xl border border-white/10 outline-none
                         placeholder:text-gray-500/50 hover:border-[#f47b20]/60 hover:bg-[#03070c]'
                    >Register</button>
                    <div className=' flex justify-center items-center'>
                        already have account. <Link to='/login' className=' underline'> login</Link></div>
                </form>


            </div>
            {/* right */}
            <div className='h-screen w-[60%] bg-amber-500/10 hidden md:flex'>

            </div>
        </main>
    )
}
