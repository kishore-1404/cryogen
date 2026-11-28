import { Tabs, TabsList, TabsPanel, TabsTrigger } from "@/components/ui/tabs";

export interface ComparisonVariant {
  id: string;
  label: string;
  summary: string;
  content: React.ReactNode;
}

/** Accessible tabbed comparison between two or more technical approaches. */
export function Comparison({ variants }: { variants: ComparisonVariant[] }) {
  const first = variants[0]?.id ?? "a";
  return (
    <Tabs defaultValue={first}>
      <TabsList>
        {variants.map((v) => (
          <TabsTrigger key={v.id} value={v.id}>
            {v.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {variants.map((v) => (
        <TabsPanel key={v.id} value={v.id}>
          <div className="rounded-lg border border-border bg-bg/60 p-4">
            <p className="mb-3 font-sans text-xs text-fg-muted">{v.summary}</p>
            {v.content}
          </div>
        </TabsPanel>
      ))}
    </Tabs>
  );
}
