import { useState } from 'react'
import { Bell, MenuIcon } from 'lucide-react';
import { Link, Routes, Route, useLocation } from 'react-router-dom';
import { motion as Motion } from 'motion/react';
import SideNavbarSection from './SideNavbarSection';
import DashboardSection from './card/DashboardSection';
import CalendarSection from './card/CalendarSection';
import ProjectSection from './card/ProjectSection';
import DocumentSection from './card/DocumentSection';
import { RecordSection } from './card/RecordSection';

const HeaderSection = () => {
  const [isSideOpen, setIsSideOpen] = useState(false);
  const { pathname } = useLocation();
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className='flex h-dvh'>
      <SideNavbarSection isSideOpen={isSideOpen} setIsSideOpen={setIsSideOpen}/>

      {/* Keyed by page so each one opens scrolled to the top */}
      <div key={pathname} className='min-w-0 flex-1 overflow-y-auto'>
        <header className='sticky top-0 z-20 border-b border-line bg-white'>
          <div className='mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-8'>
            <button
              type='button'
              aria-label='Open menu'
              aria-expanded={isSideOpen}
              onClick={() => setIsSideOpen(true)}
              className='-ml-2 grid h-11 w-11 place-items-center rounded-lg hover:bg-brand-soft lg:hidden'
            >
              <MenuIcon className='h-5 w-5'/>
            </button>

            <p className='text-sm text-muted'>{today}</p>

            <Link
              to='/calendar'
              aria-label='View upcoming deadlines'
              className='relative ml-auto grid h-11 w-11 place-items-center rounded-lg hover:bg-brand-soft'
            >
              <Bell className='h-5 w-5'/>
              <span className='absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-red-600'/>
            </Link>
            <img
              src={`${import.meta.env.BASE_URL}img/user.png`}
              alt='Your profile'
              className='h-10 w-10 rounded-full bg-marker object-cover'
            />
          </div>
        </header>

        <Motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className='mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10'
        >
          <Routes>
            <Route path='/' element={<DashboardSection/>}/>
            <Route path='/calendar' element={<CalendarSection/>}/>
            <Route path='/projects' element={<ProjectSection/>}/>
            <Route path='/document' element={<DocumentSection/>}/>
            <Route path='/records' element={<RecordSection/>}/>
          </Routes>
        </Motion.main>
      </div>
    </div>
  )
}

export default HeaderSection
