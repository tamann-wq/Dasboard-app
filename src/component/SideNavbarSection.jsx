import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { CalendarDays, ClipboardList, FolderKanban, GraduationCap, LayoutDashboard, LibraryBig, X } from 'lucide-react'

const navList = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Calendar', to: '/calendar', icon: CalendarDays },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Document', to: '/document', icon: LibraryBig },
  { label: 'Records', to: '/records', icon: ClipboardList },
]

const SideNavbarSection = ({ isSideOpen, setIsSideOpen }) => {
  const close = () => setIsSideOpen(false)

  useEffect(() => {
    if (!isSideOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setIsSideOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isSideOpen, setIsSideOpen])

  return (
    <>
      {isSideOpen && <div className='fixed inset-0 z-30 bg-navy/50 lg:hidden' onClick={close}/>}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto bg-navy text-white transition-[translate,visibility] duration-200 motion-reduce:transition-none lg:visible lg:static lg:translate-x-0 ${
          isSideOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className='flex h-16 shrink-0 items-center gap-3 pr-3 pl-6'>
          <GraduationCap className='h-7 w-7 text-marker' aria-hidden='true'/>
          <span className='text-lg font-semibold'>Smart School</span>
          <button
            type='button'
            aria-label='Close menu'
            onClick={close}
            className='ml-auto grid h-11 w-11 place-items-center rounded-lg outline-marker hover:bg-navy-soft lg:hidden'
          >
            <X className='h-5 w-5'/>
          </button>
        </div>

        <nav aria-label='Main' className='px-3 py-4'>
          <ul className='flex flex-col gap-1'>
            {navList.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium outline-marker transition-colors ${
                      isActive ? 'bg-marker text-navy' : 'text-blue-100 hover:bg-navy-soft hover:text-white'
                    }`
                  }
                >
                  <Icon className='h-5 w-5' aria-hidden='true'/>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default SideNavbarSection
