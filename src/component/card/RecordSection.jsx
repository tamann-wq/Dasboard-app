import { activityLog, attendance, behaviour, examScores } from "../../data/school";
import Card from "../ui/Card";
import Meter from "../ui/Meter";
import PageHeader from "../ui/PageHeader";
import StatusBadge from "../ui/StatusBadge";

const attendanceCounts = [
  { label: "Days present", value: attendance.present },
  { label: "Days absent", value: attendance.absent },
  { label: "Late marks", value: attendance.late },
];

const RecordSection = () => (
  <>
    <PageHeader title="Student Records">
      View attendance, exam scores, activities, and performance insights.
    </PageHeader>

    <div className="grid gap-5 lg:grid-cols-2">
      <Card title="Attendance overview">
        <dl className="mb-8 grid grid-cols-3 divide-x divide-line">
          {attendanceCounts.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse justify-end px-4 first:pl-0 last:pr-0">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-3xl font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Meter label="Overall attendance" value={attendance.percentage} display={`${attendance.percentage}%`} />
      </Card>

      <Card title="Exam results">
        <ul className="space-y-5">
          {examScores.map(({ subject, marks, grade }) => (
            <li key={subject} className="flex items-center gap-4">
              <div className="flex-1">
                <Meter label={subject} value={marks} display={`${marks} / 100`} />
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-soft font-semibold text-brand-dark">
                <span className="sr-only">Grade </span>
                {grade}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Activity log">
        <ul className="divide-y divide-line">
          {activityLog.map(({ task, status, date }) => (
            <li key={task} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="font-medium">{task}</p>
                <p className="text-sm text-muted">{date}</p>
              </div>
              <StatusBadge status={status} />
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Behaviour & remarks">
        <ul className="divide-y divide-line">
          {behaviour.map((remark) => (
            <li key={remark} className="py-3 first:pt-0 last:pb-0">{remark}</li>
          ))}
        </ul>
      </Card>
    </div>
  </>
);

export { RecordSection };
