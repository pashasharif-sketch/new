import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
} from 'lucide-react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import {
  CAPABILITIES,
  CASE_STUDIES,
  HERO_IMAGE,
  PROCESS_STAGES,
  STUDIO_METRICS,
  type CaseStudy,
  type WorkCategory,
} from './data/studioData';

const WORK_CATEGORIES: WorkCategory[] = [
  'All Work',
  'Digital Products',
  'Industrial Web',
  'Brand Systems',
];

const INQUIRY_SCOPES = [
  'Product Architecture',
  'Design System',
  'Web Engineering',
  'Conversion Website',
] as const;

const INQUIRY_TIMELINES = ['Immediate (2–4 wks)', 'This Quarter', 'Planning Ahead'] as const;

interface FormState {
  name: string;
  email: string;
  company: string;
  scope: string;
  timeline: string;
  brief: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  brief?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  scope: 'Product Architecture',
  timeline: 'Immediate (2–4 wks)',
  brief: '',
};

export default function App() {
  const [selectedCapabilityId, setSelectedCapabilityId] = useState<string>(CAPABILITIES[0].id);
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All Work');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);

  const contactSectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const scrollToContact = (prefillScope?: string) => {
    if (prefillScope) {
      const mappedScope =
        prefillScope === 'Digital Products'
          ? 'Product Architecture'
          : prefillScope === 'Industrial Web'
            ? 'Web Engineering'
            : prefillScope === 'Brand Systems'
              ? 'Conversion Website'
              : prefillScope;
      setForm((prev) => ({ ...prev, scope: mappedScope }));
      setSubmittedSummary(null);
    }
    contactSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  const filteredStudies =
    activeCategory === 'All Work'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeCategory);

  const activeCapability =
    CAPABILITIES.find((item) => item.id === selectedCapabilityId) ?? CAPABILITIES[0];

  const validateForm = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.name.trim() || state.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(state.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!state.brief.trim() || state.brief.trim().length < 12) {
      nextErrors.brief = 'Share a short summary of your goals or timeline (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedSummary(form);
  };

  const handleResetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedSummary(null);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header onBookCall={() => scrollToContact()} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-slate-200 bg-white">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-6">
                <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                  <span>Product Architecture & Web Engineering</span>
                  <span aria-hidden="true">·</span>
                  <span>Mumbai &amp; Zurich</span>
                </p>

                <h1
                  className="font-display font-bold tracking-tight text-slate-900 text-balance leading-[1.06]"
                  style={{ fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)' }}
                >
                  Digital systems engineered for clarity, speed, and measurable revenue.
                </h1>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <p className="text-base leading-relaxed text-slate-600">
                  Kanso partners with fintech, industrial mobility, and hardware teams to design and
                  ship flagship web applications, component systems, and conversion platforms.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                  >
                    <span>Schedule Discovery Call</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-blue-800 rounded-sm"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowDownRight className="w-4 h-4 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>

            {/* Dominant 16:9 Architectural Hero Carrier */}
            <div className="mt-12 sm:mt-14 aspect-16/9 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Kanso Studio architectural workspace with engineers and designers collaborating over scale models and laptops"
                title="Kanso Studio — Mumbai & Zurich"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Full-Width 4-Column Quantitative Proof Strip */}
            <div className="mt-10 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="font-mono text-3xl sm:text-4xl font-medium tracking-tight tabular-nums text-slate-900">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-slate-900">{metric.label}</div>
                  <div className="text-xs text-slate-500 leading-relaxed">{metric.context}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities — Asymmetric Bento Grid */}
        <section id="capabilities" className="py-20 sm:py-28">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-blue-800">Capabilities</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Four integrated disciplines built to ship without handoff friction.
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                Select any discipline below to inspect deliverables, target timelines, and expected
                commercial outcomes.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {CAPABILITIES.map((capability) => {
                const isSelected = capability.id === activeCapability.id;
                return (
                  <button
                    key={capability.id}
                    type="button"
                    onClick={() => setSelectedCapabilityId(capability.id)}
                    aria-pressed={isSelected}
                    className={`${capability.spanClass} text-left p-7 sm:p-8 rounded-2xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 flex flex-col justify-between gap-6 ${
                      isSelected
                        ? 'bg-white border-blue-800 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-mono text-xs font-medium tabular-nums text-slate-400">
                          {capability.number}
                        </span>
                        <span
                          className={`text-xs font-medium tabular-nums font-mono ${
                            isSelected ? 'text-blue-800' : 'text-slate-500'
                          }`}
                        >
                          {capability.timeline}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                        {capability.number}. {capability.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                        {capability.summary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-slate-700">
                        {capability.outcome}
                      </span>
                      <span
                        className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                          isSelected ? 'text-blue-800' : 'text-slate-400'
                        }`}
                      >
                        {isSelected ? 'Active Blueprint' : 'Inspect Scope'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Capability Blueprint Inspector */}
            <div className="mt-6 p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono tabular-nums text-blue-800 font-medium">
                    {activeCapability.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Included Deliverables</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeCapability.timeline}</span>
                </div>
                <h4 className="font-display text-lg font-semibold text-slate-900">
                  {activeCapability.title} Blueprint
                </h4>
                <ul className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-2 text-sm text-slate-600">
                  {activeCapability.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => scrollToContact(activeCapability.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
              >
                <span>Scope {activeCapability.title.split(' ')[0]} Engagement</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Selected Work & Quantified Case Studies */}
        <section id="work" className="py-20 sm:py-28 bg-white border-y border-slate-200">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-blue-800">Selected Work</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Verified commercial outcomes across complex technical products.
                </h2>
              </div>

              {/* Interactive Segmented Filter Control */}
              <div
                role="tablist"
                aria-label="Filter case studies by discipline"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start lg:self-auto"
              >
                {WORK_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredStudies.map((study) => (
                <article
                  key={study.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 overflow-hidden hover:border-slate-300 transition-colors duration-150"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      aria-label={`Inspect ${study.client} case study`}
                      className="block w-full aspect-4/3 overflow-hidden bg-slate-100 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800"
                    >
                      <ResilientImage
                        src={study.imageSrc}
                        alt={study.imageAlt}
                        title={study.client}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-6 space-y-4">
                      {/* Zero-Pill Unboxed Metadata */}
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-slate-800">{study.client}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{study.year}</span>
                      </div>

                      <h3 className="font-display text-xl font-semibold tracking-tight text-slate-900 leading-snug text-balance">
                        {study.title}
                      </h3>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-200/80 flex items-end justify-between gap-4">
                    <div>
                      <div className="font-mono text-2xl font-medium tabular-nums text-blue-800">
                        {study.metricValue}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{study.metricLabel}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveStudy(study)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1.5 focus-visible:outline-2 focus-visible:outline-blue-800 rounded-sm"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process & Attributable Client Proof (Claim-to-Proof Adjacency) */}
        <section id="process" className="py-20 sm:py-28">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left: 4-Stage Engineering Process */}
              <div className="lg:col-span-7 space-y-10">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-blue-800">Delivery Cadence</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                    A disciplined twelve-week path from audit to production.
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {PROCESS_STAGES.map((stage) => (
                    <div
                      key={stage.number}
                      className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                    >
                      <div className="sm:col-span-4 flex items-center gap-3">
                        <span className="font-mono text-xs font-medium tabular-nums text-blue-800">
                          {stage.number}
                        </span>
                        <h3 className="font-display text-base font-semibold text-slate-900">
                          {stage.title}
                        </h3>
                      </div>

                      <div className="sm:col-span-6 text-sm text-slate-600 leading-relaxed">
                        {stage.description}
                      </div>

                      <div className="sm:col-span-2 sm:text-right font-mono text-xs tabular-nums text-slate-500">
                        {stage.duration}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Adjacent Attributable Client Endorsements */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-500">Client Perspectives</p>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                    Measured by engineering and revenue leaders.
                  </h3>
                </div>

                <div className="space-y-5">
                  {CASE_STUDIES.slice(0, 2).map((study) => (
                    <blockquote
                      key={study.id}
                      className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4"
                    >
                      <p className="text-sm leading-relaxed text-slate-700">
                        “{study.testimonial.quote}”
                      </p>
                      <footer className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4 text-xs">
                        <div>
                          <div className="font-semibold text-slate-900">
                            {study.testimonial.author}
                          </div>
                          <div className="text-slate-500">
                            {study.testimonial.role} · {study.testimonial.organization}
                          </div>
                        </div>
                        <span className="font-mono tabular-nums font-medium text-blue-800 shrink-0">
                          {study.metricValue}
                        </span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Lead Capture / Project Inquiry */}
        <section
          id="contact"
          ref={contactSectionRef}
          className="py-20 sm:py-28 bg-white border-t border-slate-200"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-blue-800">Start a Conversation</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                    Share your product goals and target launch window.
                  </h2>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  Every inquiry is reviewed directly by a partner architect and lead engineer. We
                  respond within one business day with a clear scope assessment.
                </p>

                <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <a
                      href="mailto:hello@kanso.studio"
                      className="text-slate-800 hover:text-blue-800 transition-colors"
                    >
                      hello@kanso.studio
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Lower Parel, Mumbai · Kreis 5, Zurich</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Booking Q1 &amp; Q2 2027 engineering slots</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submittedSummary ? (
                  <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-blue-800 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h3 className="font-display text-xl font-semibold text-slate-900">
                          Discovery request received
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          Thank you, {submittedSummary.name}. Our architecture team will reply to{' '}
                          <span className="font-medium text-slate-900">
                            {submittedSummary.email}
                          </span>{' '}
                          within one business day.
                        </p>
                      </div>
                    </div>

                    <div className="p-5 rounded-xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-500 block">Primary Discipline</span>
                        <span className="font-semibold text-slate-900 mt-0.5 block">
                          {submittedSummary.scope}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Target Window</span>
                        <span className="font-semibold text-slate-900 mt-0.5 block">
                          {submittedSummary.timeline}
                        </span>
                      </div>
                      {submittedSummary.company && (
                        <div className="sm:col-span-2">
                          <span className="text-slate-500 block">Organization</span>
                          <span className="font-semibold text-slate-900 mt-0.5 block">
                            {submittedSummary.company}
                          </span>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700">
                          Full Name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, name: e.target.value }));
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Rohan Deshmukh"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 ${
                            errors.name ? 'border-red-600' : 'border-slate-200'
                          }`}
                        />
                        {errors.name && (
                          <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700">
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, email: e.target.value }));
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="rohan@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 ${
                            errors.email ? 'border-red-600' : 'border-slate-200'
                          }`}
                        />
                        {errors.email && (
                          <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-company" className="block text-xs font-medium text-slate-700">
                        Organization (Optional)
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Acme Financial Systems"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800"
                      />
                    </div>

                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-slate-700">Primary Scope</span>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_SCOPES.map((scopeOption) => {
                          const active = form.scope === scopeOption;
                          return (
                            <button
                              key={scopeOption}
                              type="button"
                              onClick={() => setForm((prev) => ({ ...prev, scope: scopeOption }))}
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                                active
                                  ? 'bg-blue-800 text-white border-blue-800'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {scopeOption}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="block text-xs font-medium text-slate-700">
                        Target Timeline
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_TIMELINES.map((timelineOption) => {
                          const active = form.timeline === timelineOption;
                          return (
                            <button
                              key={timelineOption}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, timeline: timelineOption }))
                              }
                              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-800 ${
                                active
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              {timelineOption}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-brief" className="block text-xs font-medium text-slate-700">
                        Project Context &amp; Objectives
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={4}
                        value={form.brief}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, brief: e.target.value }));
                          if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                        }}
                        placeholder="Tell us what you are building, key technical constraints, and what success looks like 90 days after launch."
                        aria-invalid={Boolean(errors.brief)}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800/20 focus:border-blue-800 ${
                          errors.brief ? 'border-red-600' : 'border-slate-200'
                        }`}
                      />
                      {errors.brief && (
                        <p className="flex items-center gap-1.5 text-xs text-red-700 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.brief}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-slate-500">
                        NDA available upon initial reply.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
                      >
                        <span>Send Discovery Request</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="font-display text-lg font-bold tracking-tight text-slate-900">
              Kanso
            </div>
            <p className="text-xs text-slate-500">
              Digital Product Architecture &amp; Web Engineering · Mumbai &amp; Zurich
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <a href="#capabilities" className="hover:text-slate-900 transition-colors">
              Capabilities
            </a>
            <a href="#work" className="hover:text-slate-900 transition-colors">
              Selected Work
            </a>
            <a href="#process" className="hover:text-slate-900 transition-colors">
              Process
            </a>
            <a href="mailto:hello@kanso.studio" className="hover:text-slate-900 transition-colors">
              hello@kanso.studio
            </a>
            <span className="text-slate-400">© 2026 Kanso Studio</span>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
        onStartProject={(category) => {
          setActiveStudy(null);
          scrollToContact(category);
        }}
      />
    </div>
  );
}
