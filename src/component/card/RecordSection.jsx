import React from "react";
import { motion } from "framer-motion";
import { CalendarCheck, BookOpen, Award, Activity } from "lucide-react";

const RecordSection = () => {
  const attendance = {
    present: 18,
    absent: 3,
    late: 1,
    percentage: 87,
  };

  const examScores = [
    { subject: "Mathematics", marks: 92, grade: "A", color: "text-green-600" },
    { subject: "Science", marks: 88, grade: "A", color: "text-blue-600" },
    { subject: "English", marks: 81, grade: "B+", color: "text-yellow-600" },
    { subject: "Social Studies", marks: 77, grade: "B", color: "text-orange-600" },
  ];

  const activityLog = [
    { task: "Science Lab Report Submission", status: "Completed", date: "Jan 20" },
    { task: "Poem Recitation Participation", status: "Participated", date: "Jan 18" },
    { task: "EVS Worksheet Submission", status: "Completed", date: "Jan 17" },
  ];

  const behaviour = [
    "Very active during class discussions",
    "Improved handwriting and presentation",
    "Needs to submit homework on time",
  ];

  return (
    <div className="py-10 px-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-blue-900">Student Records</h1>
        <p className="text-slate-700 text-lg">
          View attendance, exam scores, activities, and performance insights.
        </p>
      </motion.div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-2 gap-8">

        {/* 1. Attendance Overview */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <CalendarCheck className="text-blue-600 w-7 h-7" />
            <h2 className="text-2xl font-bold text-slate-900">Attendance Overview</h2>
          </div>

          <div className="space-y-3 text-slate-700">
            <p><strong>Days Present:</strong> {attendance.present}</p>
            <p><strong>Days Absent:</strong> {attendance.absent}</p>
            <p><strong>Late Marks:</strong> {attendance.late}</p>

            <div className="mt-4">
              <p className="text-lg font-semibold text-slate-800">Overall Attendance</p>
              <div className="mt-2 w-full bg-blue-100 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full"
                  style={{ width: `${attendance.percentage}%` }}
                ></div>
              </div>
              <p className="mt-1 text-blue-600 font-bold">{attendance.percentage}%</p>
            </div>
          </div>
        </motion.div>

        {/* 2. Exam Results */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="text-purple-600 w-7 h-7" />
            <h2 className="text-2xl font-bold text-slate-900">Exam Results</h2>
          </div>

          <div className="space-y-4">
            {examScores.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between bg-slate-50 p-4 rounded-xl border"
              >
                <span className="font-medium">{item.subject}</span>
                <span className="font-semibold">{item.marks}/100</span>
                <span className={`font-bold ${item.color}`}>{item.grade}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 3. Activity Logs */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <Activity className="text-teal-600 w-7 h-7" />
            <h2 className="text-2xl font-bold text-slate-900">Activity Log</h2>
          </div>

          <div className="space-y-4">
            {activityLog.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex justify-between bg-slate-50 p-4 rounded-xl border"
              >
                <div>
                  <p className="font-semibold text-slate-800">{log.task}</p>
                  <p className="text-sm text-slate-600">{log.date}</p>
                </div>
                <span className="text-blue-600 font-medium">{log.status}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 4. Behaviour Section */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-lg p-6 border border-slate-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <Award className="text-yellow-600 w-7 h-7" />
            <h2 className="text-2xl font-bold text-slate-900">Behaviour & Remarks</h2>
          </div>

          <ul className="space-y-3 text-slate-700">
            {behaviour.map((text, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-slate-50 p-4 rounded-xl border"
              >
                {text}
              </motion.li>
            ))}
          </ul>
        </motion.div>

      </div>
    </div>
  );
};

export { RecordSection };
