"use client";

import { useId, useState } from "react";

export function CoachPlaque({
  about,
  fullName,
  facts = [],
  lines = [],
}: {
  about: string;
  fullName?: string;
  facts?: string[];
  lines?: string[];
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  if (!about) return null;

  return (
    <div className="mt-3 overflow-hidden rounded-2xl border-[2.5px] border-ink bg-cream text-ink">
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-between gap-2 bg-sun px-3 text-left text-sm font-black"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        О тренере
        <span aria-hidden="true">{open ? "–" : "+"}</span>
      </button>
      <div id={panelId} hidden={!open} className="border-t-[2.5px] border-ink p-3 text-sm leading-relaxed">
        {fullName ? <p className="font-black">{fullName}</p> : null}
        <p className={fullName ? "mt-1" : undefined}>{about}</p>
        {facts.length ? (
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        ) : null}
        {lines.length ? (
          <ul className="mt-2 space-y-1">
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
