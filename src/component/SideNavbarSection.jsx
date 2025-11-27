import React from 'react'
import {Link} from 'react-router-dom'
import { X } from 'lucide-react'

const SideNavbarSection = ({isSideOpen, setIsSideOpen}) => {
    const navList = ["Dashboard", "Calendar", "Projects", "Document", "Records"]
  return (
   <>
        <aside className = {`px-6 bg-blue-100 w-64 lg:static fixed py-4 h-screen ${isSideOpen ? 'translate-x-0' : '-translate-x-64'} lg:translate-x-0`}>
            <div>
                <div className='flex items-center lg:justify-center justify-between border-b border-b-gray-400'>
                    <h1 className='text-3xl font-bold py-2 mb-3'>Logo</h1>
                    <X className=' lg:hidden h-5 w-5 text-slate-800' onClick={()=>setIsSideOpen(!isSideOpen)}/>
                </div>
               < div className='px-6 py-6'>
                  <ul className='flex  flex-col gap-3'>
                    {navList.map((navItems, index)=>(
                        <li key={index} className='text-slate-700 hover:text-white hover:bg-blue-500 font-semibold py-2 px-3 rounded-md'>
                            <Link onClick={()=>setIsSideOpen(!isSideOpen)} to={navItems === "Dashboard" ? '/' : `/${navItems.toLowerCase()}`} >{navItems}</Link>
                        </li>
                    ))}
               </ul>
               </div>
            </div>
        </aside>
   </>
  )
} 

export default SideNavbarSection