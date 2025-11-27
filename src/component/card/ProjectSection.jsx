import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const ProjectSection = () => {
  const tabs = ["Academic", "Creative", "Group Work", "Technology"];
  const [activeTab, setActiveTab] = useState("Academic");

  const COLORS = ["#8B5CF6", "#F43F5E", "#F59E0B"];

  const progressData = [
    { name: "Completed", value: 23 },
    { name: "Remaining", value: 7 },
    { name: "In Progress", value: 10 },
  ];

  const projectList = [
    {
      title: "Solar System Model",
      student: "Ananya Verma",
      class: "5A",
      status: "Approved",
    },
    {
      title: "Water Conservation Poster",
      student: "Manish Rao",
      class: "4B",
      status: "Pending",
    },
    {
      title: "Science Experiment Report",
      student: "Neha Sinha",
      class: "7B",
      status: "Reviewing",
    },
  ];

  return (
    <div className="py-10 px-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h1 className="text-4xl font-bold text-blue-900 mb-2">
          Projects Overview
        </h1>
        <p className="text-slate-700 text-lg">
          Track ongoing, completed, and upcoming student projects.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-4 mb-10">
        {tabs.map((tab, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveTab(tab)}
            whileTap={{ scale: 0.92 }}
            className={`px-5 py-2 rounded-full font-medium transition-all ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow-md"
                : "bg-blue-100 text-blue-700 hover:bg-blue-200"
            }`}
          >
            {tab}
          </motion.button>
        ))}
      </div>

      {/* GRID Layout */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">

        {/* Card: Progress Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-xl p-6 border border-slate-100"
        >
          <h2 className="text-xl font-bold text-slate-800 text-center mb-4">
            Global Project Statistic
          </h2>

          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={progressData}
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {progressData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="text-center mt-2">
            <h3 className="text-2xl font-extrabold text-slate-900">
              23 Completed
            </h3>
            <p className="text-blue-600 font-semibold">(75% This Term)</p>
          </div>
        </motion.div>

        {/* Card: Latest Submissions */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-6 border border-slate-100"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-800">Latest Submissions</h2>
            <button className="text-blue-600 font-semibold">View All</button>
          </div>

          <div className="space-y-5">
            {projectList.map((p, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-slate-50 rounded-xl border border-slate-200"
              >
                <h3 className="font-bold text-slate-800 text-lg">{p.title}</h3>
                <p className="text-slate-600 text-sm">
                  {p.student} — Class {p.class}
                </p>

                {/* Status pill */}
                <span
                  className={`mt-2 inline-block px-3 py-1 text-sm rounded-full ${
                    p.status === "Approved"
                      ? "bg-green-100 text-green-600"
                      : p.status === "Pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {p.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Card: Upcoming Deadlines */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl p-6 border border-slate-100"
        >
          <h2 className="text-xl font-bold text-slate-800 mb-4">Upcoming Deadlines</h2>

          <ul className="space-y-4">
            <li className="flex justify-between items-center">
              <span className="font-medium text-slate-700">
                My Family Tree Project – Class 3
              </span>
              <span className="text-blue-600 font-semibold">Jan 26</span>
            </li>

            <li className="flex justify-between items-center">
              <span className="font-medium text-slate-700">
                Science Experiment Report – Class 7
              </span>
              <span className="text-blue-600 font-semibold">Jan 28</span>
            </li>

            <li className="flex justify-between items-center">
              <span className="font-medium text-slate-700">
                English Story Writing – Class 6
              </span>
              <span className="text-blue-600 font-semibold">Jan 29</span>
            </li>
          </ul>
        </motion.div>

      </div>
    </div>
  );
};

export default ProjectSection;
