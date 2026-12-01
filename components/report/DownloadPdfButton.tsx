'use client';
import { useState } from 'react';
import { Download } from 'lucide-react';
import { track } from '@/lib/analytics';

export function DownloadPdfButton({ slug, title, className = '' }: { slug: string; title: string; className?: string }) {
  const [busy, setBusy] = useState(false);

  async function onClick() {
    setBusy(true);
    track('pdf_download', { slug });
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>('img'));
    imgs.forEach((i) => { i.loading = 'eager'; });
    await Promise.all(imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {}))));

    const prev = document.title;
    document.title = `${title} - Google Profile Report`;
    const restore = () => { document.title = prev; window.removeEventListener('afterprint', restore); };
    window.addEventListener('afterprint', restore);
    setBusy(false);
    window.print();
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#111] bg-white px-4 py-2 text-sm font-semibold text-[#111] transition hover:bg-[#fdf3dc] disabled:opacity-60 print:hidden ${className}`}
    >
      <Download className="h-4 w-4" /> {busy ? 'Preparing…' : 'Download PDF'}
    </button>
  );
}