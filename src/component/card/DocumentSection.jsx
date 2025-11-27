import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, FileSpreadsheet, FileBarChart, FileCheck, ArrowDownCircle } from "lucide-react";

const DocumentSection = () => {
  const tabs = ["Study Material", "Homework", "Reports", "Certificates", "Circulars"];
  const [activeTab, setActiveTab] = useState("Study Material");

  const documents = {
    "Study Material": [
      { title: "Chapter 5 – Human Body", type: "PDF", size: "1.2 MB", date: "Jan 22", icon: FileText },
      { title: "Algebra Notes – Class 8", type: "PDF", size: "850 KB", date: "Jan 19", icon: FileText },
      { title: "EVS Worksheets – Class 5", type: "Sheet", size: "600 KB", date: "Jan 17", icon: FileSpreadsheet },
    ],

    Homework: [
      { title: "Fractions Worksheet", type: "PDF", size: "500 KB", date: "Jan 23", icon: FileText },
      { title: "English Essay Format", type: "PDF", size: "420 KB", date: "Jan 20", icon: FileText },
    ],

    Reports: [
      { title: "Progress Report – Term 1", type: "PDF", size: "1.8 MB", date: "Jan 12", icon: FileBarChart },
      { title: "Attendance Report – Class 7", type: "PDF", size: "950 KB", date: "Jan 10", icon: FileBarChart },
    ],

    Certificates: [
      { title: "Science Fair Participation", type: "PDF", size: "350 KB", date: "Jan 5", icon: FileCheck },
      { title: "Sports Day Certificate", type: "PDF", size: "410 KB", date: "Jan 3", icon: FileCheck },
    ],

    Circulars: [
      { title: "Sports Day Circular", type: "PDF", size: "300 KB", date: "Jan 18", icon: FileText },
      { title: "Holiday List 2025", type: "PDF", size: "600 KB", date: "Jan 14", icon: FileText },
    ],
  };

  return (
    <div className="py-10 px-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold text-blue-900 mb-2">
          Document Library
        </h1>
        <p className="text-slate-700 text-lg">
          Browse, download, and manage all school-related documents.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-3 mb-8 overflow-x-auto">
        {tabs.map((tab, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveTab(tab)}
            whileTap={{ scale: 0.9 }}
            className={`
              px-5 py-2 rounded-full font-medium transition-all whitespace-nowrap
              ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }
            `}
          >
            {tab}
          </motion.button>
        ))}
      </div>

      {/* Documents Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 15 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6"
        >
          {documents[activeTab].map((doc, index) => {
            const Icon = doc.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-md border p-5 hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-100 flex items-center justify-center rounded-xl">
                    <Icon className="h-7 w-7 text-blue-700" />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{doc.title}</h3>
                    <p className="text-sm text-blue-600 font-medium">
                      {doc.type} • {doc.size}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6 pt-4 border-t">
                  <span className="text-sm text-slate-600">Uploaded: {doc.date}</span>

                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg flex items-center gap-1 hover:bg-blue-700 transition-all">
                    <ArrowDownCircle className="w-5 h-5" />
                    <span className="text-sm">Download</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default DocumentSection;
