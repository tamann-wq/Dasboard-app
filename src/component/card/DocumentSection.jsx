import { useState } from "react";
import { motion as Motion } from "motion/react";
import { Download } from "lucide-react";
import { documents } from "../../data/school";
import PageHeader from "../ui/PageHeader";
import Tabs from "../ui/Tabs";

const tabs = Object.keys(documents);

const DocumentSection = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <>
      <PageHeader title="Document Library">
        Browse, download, and manage all school-related documents.
      </PageHeader>

      <Tabs label="Document type" tabs={tabs} active={activeTab} onChange={setActiveTab} />

      <Motion.ul
        key={activeTab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="divide-y divide-line rounded-xl border border-line bg-white"
      >
        {documents[activeTab].map(({ title, type, size, date, icon: Icon }) => (
          <li key={title} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4 sm:flex-nowrap sm:px-6">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="font-medium">{title}</h2>
              <p className="text-sm text-muted">{type}, {size}. Uploaded {date}</p>
            </div>

            <button
              type="button"
              aria-label={`Download ${title}`}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-medium text-brand transition-colors hover:border-brand hover:bg-brand-soft sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download
            </button>
          </li>
        ))}
      </Motion.ul>
    </>
  );
};

export default DocumentSection;
