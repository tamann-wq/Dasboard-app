import { Link } from 'react-router-dom'
import { attendance, documents, examScores, projectTotal, projectsCompleted } from '../../data/school'
import Card from '../ui/Card'
import DeadlineList from '../ui/DeadlineList'
import Meter from '../ui/Meter'
import PageHeader from '../ui/PageHeader'
import SubmissionList from '../ui/SubmissionList'

const highlights = [
  {
    head: 'Empowering Students Through Technology',
    para: 'We combine innovative digital tools with a learner-centric approach to make education more interactive, engaging, and effective.'
  },
  {
    head: 'Your Complete Digital Learning Hub',
    para: 'Access videos, audio lessons, e-books, assignments, attendance, and more in one beautifully designed digital space.'
  },
  {
    head: 'Building a Future-Ready Generation',
    para: 'Our platform uses modern UI, smooth workflows, and smart automation to help students learn better and teachers work smarter.'
  },
  {
    head: 'A Seamless Experience for Students & Teachers',
    para: 'From online homework to attendance tracking and digital libraries, everything you need is just one click away.'
  },
]

// Dates carry no year, so any fixed year works for ordering them.
const uploadedAt = (doc) => new Date(`${doc.date}, 2000`)
const recentDocuments = Object.values(documents)
  .flat()
  .sort((a, b) => uploadedAt(b) - uploadedAt(a))
  .slice(0, 3)

const averageMarks = examScores.reduce((sum, exam) => sum + exam.marks, 0) / examScores.length

const CardLink = ({ to, children }) => (
  <Link to={to} className='shrink-0 text-sm font-medium text-brand underline-offset-4 hover:underline'>
    {children}
  </Link>
)

const DashboardSection = () => (
  <>
    <PageHeader title='Welcome to the Smart School Portal'>
      Experience a modern and intelligent way of learning. Our smart portal brings students,
      teachers, and parents together on one seamless platform.
    </PageHeader>

    <div className='grid gap-5 lg:grid-cols-5'>
      <Card title='Upcoming deadlines' action={<CardLink to='/calendar'>Calendar</CardLink>} className='lg:col-span-3'>
        <DeadlineList/>
      </Card>

      <Card title='This term' action={<CardLink to='/records'>Records</CardLink>} className='lg:col-span-2'>
        <div className='space-y-6'>
          <Meter label='Attendance' value={attendance.percentage} display={`${attendance.percentage}%`}/>
          <Meter label='Average exam marks' value={averageMarks} display={`${averageMarks} / 100`}/>
          <Meter label='Projects completed' value={projectsCompleted} max={projectTotal} display={`${projectsCompleted} of ${projectTotal}`}/>
        </div>
      </Card>

      <Card title='Latest submissions' action={<CardLink to='/projects'>Projects</CardLink>} className='lg:col-span-3'>
        <SubmissionList/>
      </Card>

      <Card title='Recent documents' action={<CardLink to='/document'>Library</CardLink>} className='lg:col-span-2'>
        <ul className='divide-y divide-line'>
          {recentDocuments.map(({ title, type, size, date, icon: Icon }) => (
            <li key={title} className='flex items-center gap-3 py-3 first:pt-0 last:pb-0'>
              <Icon className='h-5 w-5 shrink-0 text-brand' aria-hidden='true'/>
              <div className='min-w-0'>
                <p className='font-medium'>{title}</p>
                <p className='text-sm text-muted'>{type}, {size}, {date}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>

    <div className='mt-12 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-2'>
      {highlights.map(({ head, para }) => (
        <section key={head}>
          <h2 className='font-semibold'>{head}</h2>
          <p className='mt-2 text-sm leading-relaxed text-muted'>{para}</p>
        </section>
      ))}
    </div>
  </>
)

export default DashboardSection
