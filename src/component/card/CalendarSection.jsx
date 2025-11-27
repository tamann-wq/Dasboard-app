import React, { useState } from "react";
import Calendar from "react-calendar";
import { motion } from "framer-motion";

const CalendarSection = () => {
  const [value, setValue] = useState(new Date());

  const featureCards = [
    {
      head: "Today's Schedule",
      para: "See all your classes, tasks, and school events scheduled for today.",
    },
    {
      head: "Important Dates",
      para: "Stay updated with exams, homework deadlines, and school activities.",
    },
    {
      head: "Monthly Overview",
      para: "View your entire academic month with a clean smart calendar.",
    },
  ];

  return (
    <>
      <div className="py-10 px-6">

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <h1 className="text-4xl font-bold text-blue-900 mb-3">
            Smart Academic Calendar
          </h1>
          <p className="text-slate-700 text-lg">
            Stay organized with classes, events, exams, and more.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mb-10">
          {featureCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-blue-100 border border-blue-200 rounded-2xl shadow-md 
                         hover:shadow-xl hover:bg-blue-200 transition-all duration-300 
                         p-6 cursor-pointer"
            >
              <h2 className="text-xl font-bold text-blue-900 mb-2">{card.head}</h2>
              <p className="text-slate-700">{card.para}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center"
        >
          <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-200">
            <Calendar onChange={setValue} value={value} />
          </div>
        </motion.div>

      </div>
    </>
  );
};

export default CalendarSection;
