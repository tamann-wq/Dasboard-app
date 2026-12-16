import { FileText, FileSpreadsheet, FileBarChart, FileCheck } from "lucide-react";

export const deadlines = [
  { title: "My Family Tree Project", className: "Class 3", date: "Jan 26" },
  { title: "Science Experiment Report", className: "Class 7", date: "Jan 28" },
  { title: "English Story Writing", className: "Class 6", date: "Jan 29" },
];

export const projectProgress = [
  { name: "Completed", value: 23, color: "var(--color-chart-1)" },
  { name: "In Progress", value: 10, color: "var(--color-chart-2)" },
  { name: "Remaining", value: 7, color: "var(--color-chart-3)" },
];

export const projectTotal = projectProgress.reduce((sum, item) => sum + item.value, 0);
export const projectsCompleted = projectProgress[0].value;

export const submissions = [
  { title: "Solar System Model", student: "Ananya Verma", className: "5A", status: "Approved" },
  { title: "Water Conservation Poster", student: "Manish Rao", className: "4B", status: "Pending" },
  { title: "Science Experiment Report", student: "Neha Sinha", className: "7B", status: "Reviewing" },
];

export const attendance = { present: 18, absent: 3, late: 1, percentage: 87 };

export const examScores = [
  { subject: "Mathematics", marks: 92, grade: "A" },
  { subject: "Science", marks: 88, grade: "A" },
  { subject: "English", marks: 81, grade: "B+" },
  { subject: "Social Studies", marks: 77, grade: "B" },
];

export const activityLog = [
  { task: "Science Lab Report Submission", status: "Completed", date: "Jan 20" },
  { task: "Poem Recitation Participation", status: "Participated", date: "Jan 18" },
  { task: "EVS Worksheet Submission", status: "Completed", date: "Jan 17" },
];

export const behaviour = [
  "Very active during class discussions",
  "Improved handwriting and presentation",
  "Needs to submit homework on time",
];

export const documents = {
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
