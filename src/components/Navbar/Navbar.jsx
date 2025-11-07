import React, { useState } from 'react'
import { navlink } from '../datas/Data'
import { Moon } from 'lucide-react'
function Navbar() {
  const [dark,light]= useState("Dark");

  return (
    <div className='bg-gray-900 py-10 flex text-white font-nunito text-xl  '>
        <div className="container flex items-center justify-between gap-10 ">
            <div><h1>Where in the world?</h1></div>
            </div>
        </div>
  )
}

export default Navbar