import { deadlines } from "../../data/school";

const DeadlineList = () => (
  <ul className="divide-y divide-line">
    {deadlines.map(({ title, className, date }) => {
      const [month, day] = date.split(" ");

      return (
        <li key={title} className="flex items-center gap-4 py-3 first:pt-0 last:pb-0">
          <div className="w-12 shrink-0 rounded-lg bg-marker py-1.5 text-center text-navy">
            <span className="block text-xs font-medium">{month}</span>
            <span className="block text-lg leading-tight font-semibold tabular-nums">{day}</span>
          </div>
          <div className="min-w-0">
            <p className="font-medium">{title}</p>
            <p className="text-sm text-muted">{className}</p>
          </div>
        </li>
      );
    })}
  </ul>
);

export default DeadlineList;
