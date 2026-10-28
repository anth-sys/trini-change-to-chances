import { CheckCircle2 } from "lucide-react";

export function Feedback({ message }: { message: string }) {
  return <p role="status" aria-live="polite" className="flex min-h-5 items-start gap-2 text-sm text-success">{message && <><CheckCircle2 className="mt-0.5 size-4 shrink-0" /><span>{message}</span></>}</p>;
}