import { Check, Clock, Eye } from "lucide-react";

const STYLES = {
  Approved: { icon: Check, className: "bg-green-100 text-green-900" },
  Completed: { icon: Check, className: "bg-green-100 text-green-900" },
  Participated: { icon: Check, className: "bg-brand-soft text-brand-dark" },
  Pending: { icon: Clock, className: "bg-amber-100 text-amber-900" },
  Reviewing: { icon: Eye, className: "bg-brand-soft text-brand-dark" },
};

const StatusBadge = ({ status }) => {
  const { icon: Icon, className } = STYLES[status];

  return (
    <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium ${className}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
};

export default StatusBadge;
