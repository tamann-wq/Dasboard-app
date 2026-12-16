import { submissions } from "../../data/school";
import StatusBadge from "./StatusBadge";

const SubmissionList = () => (
  <ul className="divide-y divide-line">
    {submissions.map(({ title, student, className, status }) => (
      <li key={title} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
        <div className="min-w-0">
          <p className="font-medium">{title}</p>
          <p className="text-sm text-muted">{student}, Class {className}</p>
        </div>
        <StatusBadge status={status} />
      </li>
    ))}
  </ul>
);

export default SubmissionList;
