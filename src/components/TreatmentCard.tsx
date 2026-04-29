import { Sparkles } from "lucide-react";

export default function TreatmentCard({ title }: { title: string }) {
  return (
    <div className="card-soft p-5 flex flex-col gap-4">
      <div className="icon-tile">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="font-medium text-foreground">{title}</div>
    </div>
  );
}
