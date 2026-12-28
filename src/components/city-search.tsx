"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";
import useKey from "react-use/lib/useKey";
import { Button } from "@/components/ui/button";

const loadDialog = () => import("@/components/city-search-dialog");
const CitySearchDialog = dynamic(loadDialog, { ssr: false });

const preloadDialog = () => void loadDialog();

const isShortcut = (event: KeyboardEvent): boolean =>
  event.key === "/" &&
  !event.ctrlKey &&
  !event.metaKey &&
  !event.altKey &&
  !(
    event.target instanceof HTMLElement &&
    event.target.closest("input, textarea, select, [contenteditable]")
  );

export function CitySearch() {
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useState(0);

  const openDialog = () => {
    if (open) return;
    setSessionId((id) => id + 1);
    setOpen(true);
  };

  useKey(
    isShortcut,
    (event) => {
      event.preventDefault();
      openDialog();
    },
    {},
    [open]
  );

  return (
    <>
      <Button
        variant="outline"
        className="size-10 rounded-full text-muted-foreground md:w-52 md:justify-start lg:w-64"
        onClick={openDialog}
        onPointerEnter={preloadDialog}
        onFocus={preloadDialog}
        aria-label="Search cities"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-keyshortcuts="/"
      >
        <Search aria-hidden="true" />
        <span className="hidden md:inline">Search cities...</span>
        <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-xs text-muted-foreground md:inline">
          /
        </kbd>
      </Button>
      {sessionId > 0 && (
        <CitySearchDialog key={sessionId} open={open} onOpenChange={setOpen} />
      )}
    </>
  );
}
