import React from 'react'
import { useState } from 'react'
import axios from "axios";
import { Search } from 'lucide-react';

function Searchbar({handleSubmit,setCountry,country,HandleFilter}) {
       
  return (
    <div>
       <div className="container py-10 relative   ">
        <div className='flex justify-between gap-10'>
        <form
            onSubmit={handleSubmit}
            className="relative flex items-center w-full max-w-md"
        >
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
            type="text"
            placeholder="Search for a country"
            value={country}
            className="bg-gray-900 text-white px-10 py-3 rounded-lg w-full outline-none border border-gray-700 focus:border-white-500 transition"
            onChange={(e) => setCountry(e.target.value)}
            />
        </form>
        {/* filter */}
        <div className='flex items-center bg-gray-900 px-2 py-2 rounded-lg border border-gray-700'>
          <select name="" id="region"
          className='bg-gray-900 text-white outline-none '
          onChange={(e)=> HandleFilter(e.target.value)}
          >
          <option value="" className='px-2 py-2 outline-none'>Filter by Region</option>
          <option value="africa" className='px-2 py-2 outline-none'>Africa</option>
          <option value="americas" className='px-2 py-2 outline-none'>Americas</option>
          <option value="asia" className='px-2 py-2 outline-none'>Asia</option>
          <option value="europe" className='px-2 py-2 outline-none'>Europe</option>
          <option value="oceania" className='px-2 py-2 outline-none'>Oceania</option>
          </select>
        </div>
        </div>
        

        <div>
            
        </div>
        </div>

    </div>
  )
}

export default Searchbar