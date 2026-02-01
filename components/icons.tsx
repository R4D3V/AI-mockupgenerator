
import React from 'react';

export const UploadIcon: React.FC = () => (
    <svg className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
    </svg>
);

export const DownloadIcon: React.FC = () => (
    <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 19">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
    </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 3.5a1.5 1.5 0 0 1 3 0V1.5a1.5 1.5 0 0 1-3 0V3.5ZM10 18.5a1.5 1.5 0 0 1 3 0v-2a1.5 1.5 0 0 1-3 0v2ZM4 10.5a1.5 1.5 0 0 0 0 3H1.5a1.5 1.5 0 0 0 0-3H4Zm15-3a1.5 1.5 0 0 0-3 0v3a1.5 1.5 0 0 0 3 0v-3ZM6.364 6.364a1.5 1.5 0 0 0-2.122 0l-1.06 1.06a1.5 1.5 0 0 0 2.121 2.122l1.06-1.061a1.5 1.5 0 0 0 0-2.122Zm10.606 8.485a1.5 1.5 0 0 0 0 2.121l1.061 1.061a1.5 1.5 0 0 0 2.121-2.121l-1.06-1.06a1.5 1.5 0 0 0-2.122 0Z" />
        <path d="m11.162 3.322 2.53-2.53a1.5 1.5 0 0 0-2.121-2.121l-2.53 2.53a1.5 1.5 0 0 0 2.121 2.121ZM3.322 13.282l-2.53 2.53a1.5 1.5 0 0 0 2.121 2.121l2.53-2.53a1.5 1.5 0 0 0-2.121-2.121Z" />
    </svg>
);

export const XMarkIcon: React.FC = () => (
    <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
    </svg>
);
