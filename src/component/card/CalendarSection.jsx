import { useState } from "react";
import Calendar from "react-calendar";
import Card from "../ui/Card";
import DeadlineList from "../ui/DeadlineList";
import PageHeader from "../ui/PageHeader";

const CalendarSection = () => {
  const [value, setValue] = useState(new Date());
  const isToday = value.toDateString() === new Date().toDateString();

  return (
    <>
      <PageHeader title="Smart Academic Calendar">
        Stay organized with classes, events, exams, and more.
      </PageHeader>

      <div className="grid items-start gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <Calendar className="school-calendar" onChange={setValue} value={value} />
          <p className="mt-5 border-t border-line pt-4 text-sm text-muted">
            View your entire academic month with a clean smart calendar.
          </p>
        </Card>

        <div className="grid gap-5">
          <section className="rounded-xl bg-navy p-5 text-white sm:p-6" aria-live="polite">
            <h2 className="text-sm font-medium text-blue-100">
              {isToday ? "Today's schedule" : "Selected day"}
            </h2>
            <p className="mt-2 text-2xl font-semibold">
              {value.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-blue-100">
              See all your classes, tasks, and school events scheduled for {isToday ? "today" : "this day"}.
            </p>
          </section>

          <Card title="Important dates">
            <DeadlineList />
          </Card>
        </div>
      </div>
    </>
  );
};

export default CalendarSection;
