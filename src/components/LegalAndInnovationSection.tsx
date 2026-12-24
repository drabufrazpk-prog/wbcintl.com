import { ArrowUpRight, Lightbulb } from 'lucide-react';
import { STUDENT_INNOVATION_FORUM } from '../data/legalAndTermsData';
import { portalLink } from '../data/wbcData';

interface LegalAndInnovationSectionProps {
  onOpenTermsPage: () => void;
  onOpenStudentInternship: () => void;
}

export function LegalAndInnovationSection({
  onOpenStudentInternship,
}: LegalAndInnovationSectionProps) {
  return (
    <section className="bg-slate-50 py-14 lg:py-16 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* WBC Student Innovation & Investor Forum */}
        <div className="bg-[#0a1b34] text-white rounded-lg p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#fccd6f] tracking-wide">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{STUDENT_INNOVATION_FORUM.subtitle}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              {STUDENT_INNOVATION_FORUM.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {STUDENT_INNOVATION_FORUM.description}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#fccd6f] pt-1">
              {STUDENT_INNOVATION_FORUM.motto}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={portalLink('student-innovation')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Join Innovation Forum</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenStudentInternship}
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Student Internship</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
