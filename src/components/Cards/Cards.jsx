import React, { useState,useRef } from 'react'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";

function Cards({result}) {

  return (
    <div className='py-10'>
        <motion.div
        initial={{opacity:0, y:0}}
         whileInView={{opacity:1, scale:1, y:-50}}
        transition={{delay:0.2,
           easeIn: "easeInOut",
        }}
        className="container grid md:grid-cols-4 grid-cols-2 gap-10">
            {
                result.map((item,id)=>(
                    <div key={item.cca3 || id} className='cards bg-gray-700 text-white rounded-lg px-4 py-4 space-y-2 w-[300px] hover:scale-105 duration-200 transition ease-in'>
                        <img src={item.flags.png} alt="" className='w-[400px] mb-5'/>
                        <h3 className="text-lg font-bold">{item.name.common}</h3>
                        <p><strong>Capital:</strong> {item.capital?.[0]}</p>
                        <p><strong>Region:</strong> {item.region}</p>
                        <p><strong>Population:</strong> {item.population.toLocaleString()}</p>
                    </div>
                ))
            }
        </motion.div>
    </div>
  )
}

export default Cards