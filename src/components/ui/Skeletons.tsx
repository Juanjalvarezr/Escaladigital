import React from 'react';

export const CardSkeleton: React.FC = () => (
  <div className="bg-dark-secondary/60 border border-gray-800/80 rounded-2xl p-5 overflow-hidden animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="space-y-2 w-3/4">
        <div className="h-5 bg-gray-800 rounded-md w-2/3"></div>
        <div className="h-3 bg-gray-800/60 rounded-md w-4/5"></div>
      </div>
      <div className="w-10 h-10 rounded-xl bg-gray-800/70"></div>
    </div>
    <div className="space-y-2 mb-4">
      <div className="flex justify-between">
        <div className="h-3 bg-gray-800/70 rounded w-16"></div>
        <div className="h-3 bg-gray-800/70 rounded w-8"></div>
      </div>
      <div className="h-2 bg-gray-800 rounded-full w-full"></div>
    </div>
    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-800/40">
      <div className="h-4 bg-gray-800/50 rounded w-16"></div>
      <div className="h-4 bg-gray-800/50 rounded w-16 ml-auto"></div>
    </div>
  </div>
);

export const DashboardSkeleton: React.FC = () => (
  <div className="min-h-screen bg-dark-bg text-white p-4 sm:p-8 max-w-7xl mx-auto space-y-8 animate-pulse">
    {/* Header Skeleton */}
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-800/80">
      <div className="space-y-3">
        <div className="h-8 bg-gray-800 rounded-lg w-64"></div>
        <div className="h-4 bg-gray-800/60 rounded w-80"></div>
      </div>
      <div className="flex items-center gap-3">
        <div className="h-10 w-28 bg-gray-800 rounded-xl"></div>
        <div className="h-10 w-10 bg-gray-800 rounded-full"></div>
      </div>
    </div>

    {/* Hero / Banner Skeleton */}
    <div className="h-44 bg-gradient-to-r from-gray-900 to-gray-800/50 rounded-2xl border border-gray-800/60 p-6 flex flex-col justify-between">
      <div className="space-y-3">
        <div className="h-6 bg-gray-700/60 rounded-md w-48"></div>
        <div className="h-4 bg-gray-800/70 rounded-md w-3/4"></div>
      </div>
      <div className="h-10 bg-gray-700/80 rounded-xl w-36"></div>
    </div>

    {/* Stats & Radar Grid Skeleton */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 h-80 bg-dark-secondary/60 border border-gray-800/80 rounded-2xl p-5">
        <div className="h-5 bg-gray-800 rounded w-32 mb-4"></div>
        <div className="h-56 bg-gray-800/30 rounded-xl flex items-center justify-center">
          <div className="w-32 h-32 rounded-full border border-gray-800/60"></div>
        </div>
      </div>
      <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  </div>
);

export const PageLoader: React.FC<{ label?: string }> = ({ label = 'Cargando experiencia...' }) => (
  <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center p-4">
    <div className="relative flex items-center justify-center mb-6">
      <div className="absolute w-20 h-20 rounded-full bg-violet-600/20 animate-ping"></div>
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 p-[2px] animate-spin">
        <div className="w-full h-full bg-dark-bg rounded-2xl flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300"></div>
        </div>
      </div>
    </div>
    <p className="text-gray-300 font-medium text-sm tracking-wide animate-pulse">{label}</p>
  </div>
);

