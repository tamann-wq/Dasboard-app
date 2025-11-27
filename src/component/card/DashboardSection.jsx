import React from 'react'
import { motion } from 'framer-motion'

const DashboardSection = () => {

    const cardObject = [
        {
            head: 'Welcome to the Smart School Portal',
            para: 'Experience a modern and intelligent way of learning. Our smart portal brings students, teachers, and parents together on one seamless platform.'
        },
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
         {
            head: 'Welcome to the Smart School Portal',
            para: 'Experience a modern and intelligent way of learning. Our smart portal brings students, teachers, and parents together on one seamless platform.'
        },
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

    return (
        <>
            <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 py-8 px-6 gap-5'>
                {
                    cardObject.map((cardItems, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.1 }}

                            className='shadow-lg bg-blue-100 py-6 px-4 rounded-2xl border border-blue-200 
                                       hover:shadow-2xl hover:bg-blue-200 transition-all duration-300 
                                       hover:-translate-y-2 cursor-pointer'
                        >
                            <h2 className='text-xl font-bold text-blue-900 mb-3'>
                                {cardItems.head}
                            </h2>
                            <p className='text-slate-700 leading-relaxed'>
                                {cardItems.para}
                            </p>
                        </motion.div>
                    ))
                }
            </div>
        </>
    )
}

export default DashboardSection
