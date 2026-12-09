import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {

  return (
    <main className='w-full flex justify-center'>
      <header className='fixed flex justify-between md:justify-around w-full p-5 px-5 md:px-10 bg-white/10'>
        <Link to='/'>swarn</Link>
        <div className=' gap-5 hidden md:flex'>
            <Link to='/'>Abut us</Link>
            <Link to='/'>Service</Link>
            <Link to='/'>Pricing</Link>
        </div>
        <Link to='/register'>Get started</Link>
      </header>
    </main>
  )
}
