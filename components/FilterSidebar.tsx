
import React from 'react';
import { PointFilters } from '../types';

interface FilterSidebarProps {
  filters: PointFilters;
  onFilterChange: (newFilters: PointFilters) => void;
  resultCount: number;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, onFilterChange, resultCount }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onFilterChange({
      ...filters,
      [name]: value === '' ? '' : parseInt(value, 10),
    });
  };

  const clearFilters = () => {
    onFilterChange({
      redemptionMin: '',
      redemptionMax: '',
      ownershipMin: '',
      ownershipMax: '',
    });
  };

  return (
    <div className="w-full lg:w-80 bg-white border-r border-slate-200 h-full p-6 flex flex-col gap-8 shadow-sm">
      <div>
        <h2 className="text-xl font-bold text-slate-800 mb-1">Filters</h2>
        <p className="text-sm text-slate-500">{resultCount} users matching criteria</p>
      </div>

      <div className="space-y-6">
        {/* Rentang Penukaran Poin */}
        <section>
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Rentang Penukaran Poin (Redemption)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1 block">Min</span>
              <input
                type="number"
                name="redemptionMin"
                value={filters.redemptionMin}
                onChange={handleChange}
                placeholder="0"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1 block">Max</span>
              <input
                type="number"
                name="redemptionMax"
                value={filters.redemptionMax}
                onChange={handleChange}
                placeholder="99k+"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
        </section>

        {/* Rentang Kepemilikan Poin */}
        <section>
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Rentang Kepemilikan Poin (Ownership)
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1 block">Min</span>
              <input
                type="number"
                name="ownershipMin"
                value={filters.ownershipMin}
                onChange={handleChange}
                placeholder="0"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1 block">Max</span>
              <input
                type="number"
                name="ownershipMax"
                value={filters.ownershipMax}
                onChange={handleChange}
                placeholder="99k+"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="mt-auto">
        <button
          onClick={clearFilters}
          className="w-full py-2.5 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-colors flex items-center justify-center gap-2 border border-transparent hover:border-indigo-100"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
