import { useState } from "react";
import type { ComponentType } from "react";
import { definePluginApp, useSdk, useSettings } from "@get-bb/plugin-sdk/app";
import { toast } from "sonner";
import { DEFAULT_ICON, ICONS, type IconName } from "./icons";

type HeaderProps = { threadId: string; projectId: string; isCompactViewport: boolean };
// The header-component slot is retired from the public types but still renders, and it's the
// only slot that sits beside auto-compact's Compact button and gets `isCompactViewport`.
type LegacySlots = {
  experimental_threadHeaderAction(r: { id: string; title: string; component: ComponentType<HeaderProps> }): void;
};

function iconBody(value: unknown): string {
  return typeof value === "string" && value in ICONS ? ICONS[value as IconName] : ICONS[DEFAULT_ICON];
}

export function ClearButton({ threadId, isCompactViewport }: HeaderProps) {
  const { values } = useSettings();
  return <ClearButtonView threadId={threadId} icon={iconBody(values?.icon)} label="Clear context" showText={!isCompactViewport} />;
}

function ClearButtonView({ threadId, icon, label, showText }: { threadId: string; icon: string; label: string; showText: boolean }) {
  const sdk = useSdk();
  const [busy, setBusy] = useState(false);

  async function onClick(): Promise<void> {
    setBusy(true);
    try {
      await sdk.threads.clearContext({ threadId });
    } catch (error) {
      toast.error(`Clear failed: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={busy}
      onClick={() => void onClick()}
      className="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-card px-2 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-50"
    >
      {/* Static Lucide markup from icons.ts; the setting only selects a key. */}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
      {showText && "Clear"}
    </button>
  );
}

export default definePluginApp((app) => {
  (app.slots as unknown as LegacySlots).experimental_threadHeaderAction({ id: "clear", title: "Clear context", component: ClearButton });
});
