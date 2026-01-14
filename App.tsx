
import React, { useState, useMemo, useEffect } from 'react';
import FilterSidebar from './components/FilterSidebar';
import UserTable from './components/UserTable';
import InsightsPanel from './components/InsightsPanel';
import { MOCK_CUSTOMERS } from './constants';
import { PointFilters, AIInsight, Customer } from './types';
import { getCustomerInsights } from './services/geminiService';

const App: React.FC = () => {
  const [filters, setFilters] = useState<PointFilters>({
    redemptionMin: '',
    redemptionMax: '',
    ownershipMin: '',
    ownershipMax: '',
  });
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isInsightLoading, setIsInsightLoading] = useState(false);

  const filteredCustomers = useMemo(() => {
    return MOCK_CUSTOMERS.filter((customer) => {
      const redMin = filters.redemptionMin === '' ? 0 : filters.redemptionMin;
      const redMax = filters.redemptionMax === '' ? Infinity : filters.redemptionMax;
      const ownMin = filters.ownershipMin === '' ? 0 : filters.ownershipMin;
      const ownMax = filters.ownershipMax === '' ? Infinity : filters.ownershipMax;

      return (
        customer.redeemedPoints >= redMin &&
        customer.redeemedPoints <= redMax &&
        customer.totalPoints >= ownMin &&
        customer.totalPoints <= ownMax
      );
    });
  }, [filters]);

  const handleGenerateInsight = async () => {
    if (filteredCustomers.length === 0) return;
    setIsInsightLoading(true);
    const result = await getCustomerInsights(filteredCustomers);
    setInsight(result);
    setIsInsightLoading(false);
  };

  // Stats calculation
  const totalOwnership = filteredCustomers.reduce((acc, curr) => acc + curr.totalPoints, 0);
  const totalRedeemed = filteredCustomers.reduce((acc, curr) => acc + curr.redeemedPoints, 0);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50">
      <FilterSidebar 
        filters={filters} 
        onFilterChange={setFilters} 
        resultCount={filteredCustomers.length}
      />
      
      <main className="flex-1 p-4 lg:p-8 space-y-6 max-w-[1440px] mx-auto w-full">
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900">Loyalty Management</h1>
            <p className="text-slate-500 mt-1">Manage and analyze customer point dynamics.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
              Export Data
            </button>
            <button className="px-4 py-2 bg-indigo-600 rounded-xl text-sm font-semibold text-white hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100">
              Bulk Actions
            </button>
          </div>
        </header>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            label="Total Pool Point" 
            value={totalOwnership.toLocaleString()} 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
            color="indigo"
          />
          <StatCard 
            label="Points Redeemed" 
            value={totalRedeemed.toLocaleString()} 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
            color="rose"
          />
          <StatCard 
            label="Redemption Rate" 
            value={`${totalOwnership > 0 ? ((totalRedeemed / totalOwnership) * 100).toFixed(1) : 0}%`}
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>}
            color="amber"
          />
          <StatCard 
            label="Active Segments" 
            value={filteredCustomers.length.toString()} 
            icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
            color="emerald"
          />
        </div>

        <InsightsPanel 
          insight={insight} 
          isLoading={isInsightLoading} 
          onRefresh={handleGenerateInsight} 
        />

        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-lg font-bold text-slate-800">Customer Segments List</h2>
            <div className="text-xs font-medium text-slate-400">Viewing {filteredCustomers.length} out of {MOCK_CUSTOMERS.length}</div>
          </div>
          <UserTable customers={filteredCustomers} />
        </div>
      </main>
    </div>
  );
};

interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: 'indigo' | 'rose' | 'amber' | 'emerald';
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => {
  const colorMap = {
    indigo: 'bg-indigo-50 text-indigo-600',
    rose: 'bg-rose-50 text-rose-600',
    amber: 'bg-amber-50 text-amber-600',
    emerald: 'bg-emerald-50 text-emerald-600',
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={`p-3 rounded-xl ${colorMap[color]}`}>
        {icon}
      </div>
      <div>
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</div>
        <div className="text-xl font-bold text-slate-900 mt-0.5">{value}</div>
      </div>
    </div>
  );
};

export default App;
