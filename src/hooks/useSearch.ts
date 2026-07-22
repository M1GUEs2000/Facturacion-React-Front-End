import { useState, useMemo } from 'react';

export function useSearch<T>(items: T[], filterFn: (item: T, query: string, criteria: string) => boolean) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCriteria, setSearchCriteria] = useState('name');

  const filteredItems = useMemo(() => {
    if (!searchQuery) return items;
    return items.filter(item => filterFn(item, searchQuery, searchCriteria));
  }, [items, searchQuery, searchCriteria, filterFn]);

  return {
    searchQuery,
    setSearchQuery,
    searchCriteria,
    setSearchCriteria,
    filteredItems
  };
}
