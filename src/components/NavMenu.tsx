'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from './ui/AppIcon';

type MenuLink = { name: string; href: string; icon?: string; summary?: string };

export default function NavMenu({
  label,
  links,
  onNavigate,
  onOpen,
  message,
  accent,
}: {
  label: string;
  links: readonly MenuLink[];
  onNavigate?: () => void;
  onOpen?: () => void;
  message?: string;
  accent?: boolean;
}) {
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
        onClick={() => {
          if (!open) onOpen?.();
          setOpen(!open);
        }}
        className={`flex w-full items-center justify-between gap-2 whitespace-nowrap rounded-lg px-4 py-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-white lg:px-3 lg:py-2 ${accent ? 'text-[#E4FF40]' : 'text-white/80'}`}
      >
        {label}
        <Icon name="ChevronDownIcon" size={15} className={open ? 'rotate-180' : ''} />
      </button>
      <nav
        id={panelId}
        aria-label={label}
        hidden={!open}
        className="rounded-xl bg-white p-2 shadow-xl lg:absolute lg:right-0 lg:top-full lg:mt-3 lg:max-h-[calc(100dvh-120px)] lg:w-80 lg:overflow-y-auto"
      >
        {message && (
          <p role="status" className="p-3 text-sm text-primary">
            {message}
          </p>
        )}
        {links.map((link) => (
          <Link
            href={link.href}
            prefetch={false}
            key={link.href}
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="flex items-center gap-3 rounded-lg p-3 text-primary hover:bg-muted focus-visible:outline-primary"
          >
            {link.icon && <Icon name={link.icon} size={22} />}
            <span className="text-sm font-bold">
              {link.name}
              {link.summary && (
                <span className="block text-xs font-medium text-slate-600">{link.summary}</span>
              )}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
