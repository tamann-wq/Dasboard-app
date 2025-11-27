import React, { useState } from 'react'
import { Search , BellRingIcon, MenuIcon} from 'lucide-react';
import { Routes, Route } from 'react-router-dom';
import SideNavbarSection from './SideNavbarSection';
import DashboardSection from './card/DashboardSection';
import CalendarSection from './card/CalendarSection';
import ProjectSection from './card/ProjectSection';
import DocumentSection from './card/DocumentSection';
import { RecordSection } from './card/RecordSection';


const HeaderSection = () => {
    const [isSideOpen, setIsSideOpen] = useState(false);
    const handleNavbar = () => {
       setIsSideOpen(true);
    }
  return (
    <>
    <div className='flex'>
        <SideNavbarSection isSideOpen = {isSideOpen} setIsSideOpen = {setIsSideOpen}/>
        <main className='flex-1 overflow-y-auto h-screen'>
        <header className='bg-blue-100 h-20 py-4 sticky top-0 shadow-md'>
        <div className='max-w-6xl mx-auto flex px-10 justify-between items-center'>
            <div className='lg:hidden'>
                <MenuIcon className='h-5 w-5' onClick={handleNavbar}/>
            </div>
            <div className=''>
                <h1 className='text-3xl font-bold text-slate-700'>Dashboard</h1>
            </div>
            <div>
                 <div className='w-12 h-12 relative bg-slate-300 flex items-center px-2 justify-center rounded-full'>
                    <figure className='w-10 h-10'>
                        <img src="/img/user.png" alt="user-img" />
                    </figure>
                    <BellRingIcon className='absolute top-0 -right-2 w-5 h-5 text-red-700'/>
               </div>  
            </div>
        </div>
    </header>
        <Routes>
            <Route path='/' element={<DashboardSection/>}/>
            <Route path='/calendar' element = {<CalendarSection/>}/>
            <Route path='/projects' element  = {<ProjectSection/>}/>
            <Route path='/document' element = {<DocumentSection/>}/>
            <Route path='/records' element = {<RecordSection/>}/>
        </Routes>
    </main>
    </div>
    </>
  )
}

export default HeaderSection