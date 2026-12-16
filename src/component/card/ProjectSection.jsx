import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { projectProgress, projectTotal, projectsCompleted } from "../../data/school";
import Card from "../ui/Card";
import DeadlineList from "../ui/DeadlineList";
import PageHeader from "../ui/PageHeader";
import SubmissionList from "../ui/SubmissionList";
import Tabs from "../ui/Tabs";

const tabs = ["Academic", "Creative", "Group Work", "Technology"];
const completedPercent = Math.round((projectsCompleted * 100) / projectTotal);

const ProjectSection = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <>
      <PageHeader title="Projects Overview">
        Track ongoing, completed, and upcoming student projects.
      </PageHeader>

      <Tabs label="Project category" tabs={tabs} active={activeTab} onChange={setActiveTab} />

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Global project statistic" className="lg:col-span-2">
          <div className="grid items-center gap-6 sm:grid-cols-[15rem_1fr] sm:gap-12">
            <div className="relative mx-auto h-60 w-60">
              <div className="absolute inset-0 grid place-content-center text-center">
                <p className="text-4xl font-semibold">{completedPercent}%</p>
                <p className="text-sm text-muted">completed</p>
              </div>
              <PieChart width={240} height={240}>
                <Pie
                  data={projectProgress}
                  dataKey="value"
                  innerRadius={78}
                  outerRadius={108}
                  startAngle={90}
                  endAngle={-270}
                  stroke="#fff"
                  strokeWidth={2}
                >
                  {projectProgress.map(({ name, color }) => (
                    <Cell key={name} fill={color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ border: "1px solid var(--color-line)", borderRadius: 8, fontSize: 14 }}
                  itemStyle={{ color: "var(--color-ink)" }}
                />
              </PieChart>
            </div>

            <dl className="divide-y divide-line">
              {projectProgress.map(({ name, value, color }) => (
                <div key={name} className="flex items-center gap-3 py-3">
                  <span className="h-3 w-3 rounded-sm" style={{ background: color }} />
                  <dt>{name}</dt>
                  <dd className="ml-auto text-lg font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
              <div className="flex items-center py-3 text-muted">
                <dt>Total projects</dt>
                <dd className="ml-auto text-lg font-semibold tabular-nums">{projectTotal}</dd>
              </div>
            </dl>
          </div>
        </Card>

        <Card
          title="Latest submissions"
          action={
            <button type="button" className="shrink-0 text-sm font-medium text-brand underline-offset-4 hover:underline">
              View all
            </button>
          }
        >
          <SubmissionList />
        </Card>

        <Card title="Upcoming deadlines">
          <DeadlineList />
        </Card>
      </div>
    </>
  );
};

export default ProjectSection;
