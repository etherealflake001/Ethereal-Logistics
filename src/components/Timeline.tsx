import { LABEL, STEPS } from "@/lib/status";

export default function Timeline({ status }: { status: string }) {
  const at = (STEPS as readonly string[]).indexOf(status);
  return (
    <ol>
      {STEPS.map((s, i) => {
        const done = i <= at;
        return (
          <li key={s} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className={`h-4 w-4 rounded-full border-2 ${done ? "border-brand bg-brand" : "border-line"}`} />
              {i < STEPS.length - 1 && <span className={`min-h-8 w-0.5 flex-1 ${i < at ? "bg-brand" : "bg-line"}`} />}
            </div>
            <p className={`pb-6 ${done ? "text-white" : "text-dim"} ${i === at ? "font-semibold" : ""}`}>{LABEL[s]}</p>
          </li>
        );
      })}
    </ol>
  );
}
