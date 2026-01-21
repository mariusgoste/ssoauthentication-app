import { ReactNode } from 'react';

interface JobTooltipProps {
  jobName: string;
  jobId: string;
  jobHeadline?: string;
  jobDescription?: string;
  children: ReactNode;
}

export default function JobTooltip({ jobName, jobId, jobHeadline, jobDescription, children }: JobTooltipProps) {
  return (
    <div className="group relative inline-block">
      {children}
      <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block z-50 pointer-events-none">
        <div className="bg-white border-2 border-indigo-200 rounded-lg shadow-xl p-4 w-96 max-w-sm">
          {/* Job Name and ID */}
          <div className="mb-3 pb-3 border-b border-gray-200">
            <h4 className="text-gray-900 mb-1">{jobName}</h4>
            <p className="text-xs text-gray-500">Job ID: {jobId}</p>
          </div>

          {/* Job Headline */}
          {jobHeadline && (
            <div className="mb-3">
              <p className="text-sm text-gray-600 italic">{jobHeadline}</p>
            </div>
          )}

          {/* Job Description */}
          {jobDescription && (
            <div className="text-sm text-gray-700 leading-relaxed">
              <p>{jobDescription}</p>
            </div>
          )}

          {/* Tooltip Arrow */}
          <div className="absolute top-full left-6 -mt-2">
            <div className="border-8 border-transparent border-t-indigo-200"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
              <div className="border-6 border-transparent border-t-white"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
