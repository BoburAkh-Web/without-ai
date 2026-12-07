import { useState, type ReactNode } from "react";
import { cn } from "../../lib/cn";

type Tab = {
  id: string;
  label: string;
  content: ReactNode;
};

type TabsProps = {
  tabs: Tab[];
  defaultTabId?: string;
};

export function Tabs({ tabs, defaultTabId }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id);
  const activeTab = tabs.find((tab) => tab.id === activeId);

  return (
    <div>
      <div
        role="tablist"
        className="flex gap-1 overflow-x-auto border-b border-gray-200"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "-mb-px whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-800",
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="py-4">
        {activeTab?.content}
      </div>
    </div>
  );
}

// Ishlatish:
export function TabsDemo() {
  return (
    <Tabs
      tabs={[
        { id: "info", label: "Ma'lumot", content: <p>Mahsulot haqida</p> },
        { id: "reviews", label: "Sharhlar", content: <p>Sharhlar ro'yxati</p> },
        {
          id: "delivery",
          label: "Yetkazish",
          content: <p>3 kunda yetkaziladi</p>,
        },
      ]}
    />
  );
}
