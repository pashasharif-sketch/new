import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { CaseStudy } from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartProject: (clientContext: string) => void;
}

export function CaseStudyModal({ study, onClose, onStartProject }: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500 min-w-0">
            <span className="font-medium text-slate-900 truncate">{study.client}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{study.sector}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{study.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance"
            >
              {study.title}
            </h2>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-4 border-t border-slate-100">
              <span className="font-mono text-2xl sm:text-3xl font-medium tabular-nums text-blue-800">
                {study.metricValue}
              </span>
              <span className="text-sm text-slate-600">{study.metricLabel}</span>
            </div>
          </div>

          <div className="aspect-4/3 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <ResilientImage
              src={study.imageSrc}
              alt={study.imageAlt}
              title={study.client}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">The Challenge</h3>
              <p className="text-sm leading-relaxed text-slate-600">{study.challenge}</p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">Architectural Solution</h3>
              <p className="text-sm leading-relaxed text-slate-600">{study.solution}</p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Shipped Deliverables</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {study.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed"
                >
                  <Check className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <p className="text-sm sm:text-base leading-relaxed text-slate-800">
              “{study.testimonial.quote}”
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-900">{study.testimonial.author}</span>
              <span aria-hidden="true">·</span>
              <span>
                {study.testimonial.role}, {study.testimonial.organization}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <span className="text-xs text-slate-500">
              Engagement duration: <span className="font-mono tabular-nums text-slate-700">{study.duration}</span>
            </span>
            <button
              type="button"
              onClick={() => onStartProject(study.category)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              <span>Request Similar Scope</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
