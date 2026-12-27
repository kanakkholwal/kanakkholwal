import type { ReactNode } from "react";
import { Icon, type IconType } from "@/components/icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const TONES = {
  note: { variant: "info", icon: "info" },
  tip: { variant: "success", icon: "lightbulb" },
  success: { variant: "success", icon: "check" },
  warning: { variant: "warning", icon: "warning" },
  danger: { variant: "destructive", icon: "warning" },
} as const satisfies Record<string, { variant: string; icon: IconType }>;

/** `:::callout{type="tip" title="..."}`: an aside the reader should not miss. */
export function Callout({ type = "note", title, children }: { type?: string; title?: string; children?: ReactNode }) {
  const tone = TONES[type as keyof typeof TONES] ?? TONES.note;
  return (
    <Alert variant={tone.variant} className="not-prose my-6">
      <Icon name={tone.icon} aria-hidden />
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      <AlertDescription className="[&_a]:underline [&_p+p]:mt-2 [&_strong]:text-foreground">
        {children}
      </AlertDescription>
    </Alert>
  );
}
