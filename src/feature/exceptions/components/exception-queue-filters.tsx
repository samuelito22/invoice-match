'use client';

import { parseAsString, useQueryStates } from 'nuqs';

import { EXCEPTION_TYPE } from '@/shared/lib/labels';
import { NativeSelect, NativeSelectOption } from '@/shared/ui/native-select';

// Filters live in the URL (?type=&status=). shallow: false re-renders the
// server page with the new filter.
export const ExceptionQueueFilters = () => {
  const [filters, setFilters] = useQueryStates(
    { type: parseAsString, status: parseAsString },
    { shallow: false },
  );

  return (
    <div className="flex flex-wrap gap-3">
      <label className="text-text-subtle flex items-center gap-2 text-sm">
        Type
        <NativeSelect
          size="sm"
          className="w-52"
          value={filters.type ?? ''}
          onChange={(e) => setFilters({ type: e.target.value || null })}
        >
          <NativeSelectOption value="">All types</NativeSelectOption>
          {Object.entries(EXCEPTION_TYPE).map(([value, label]) => (
            <NativeSelectOption key={value} value={value}>
              {label}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <label className="text-text-subtle flex items-center gap-2 text-sm">
        Status
        <NativeSelect
          size="sm"
          className="w-40"
          value={filters.status ?? ''}
          onChange={(e) => setFilters({ status: e.target.value || null })}
        >
          <NativeSelectOption value="">Open and on hold</NativeSelectOption>
          <NativeSelectOption value="OPEN">Open</NativeSelectOption>
          <NativeSelectOption value="ON_HOLD">On hold</NativeSelectOption>
        </NativeSelect>
      </label>
    </div>
  );
};
