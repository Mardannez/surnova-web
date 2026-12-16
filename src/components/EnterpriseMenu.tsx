'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { enterprise } from '@/lib/divisions';
import Icon from './ui/AppIcon';

export default function EnterpriseMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.stopPropagation();
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold text-[#E4FF40] hover:bg-white/10 focus-visible:outline-white lg:px-3 lg:py-2"
      >
        Soluciones empresariales
        <Icon name="ChevronDownIcon" size={15} className={open ? 'rotate-180' : ''} />
      </button>
      <nav
        id={panelId}
        aria-label="Divisiones empresariales"
        hidden={!open}
        className="rounded-xl bg-white p-2 shadow-xl lg:absolute lg:right-0 lg:top-full lg:mt-3 lg:max-h-[calc(100dvh-120px)] lg:w-80 lg:overflow-y-auto"
      >
        {enterprise.map((division) => (
          <Link
            href={division.href}
            key={division.id}
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="flex items-center gap-3 rounded-lg p-3 text-primary hover:bg-muted focus-visible:outline-primary"
          >
            <Icon name={division.icon} size={22} />
            <span className="text-sm font-bold">
              {division.name}
              <span className="block text-xs font-medium text-slate-600">{division.summary}</span>
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
