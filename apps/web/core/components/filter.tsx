'use client';

import { useState, useRef, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { usePokemonStore } from '@/features/pokemon/store/pokemon-store';
import { SortIcon, TagIcon, TextFormatIcon, Typography, cn, colors } from '@pokemon-app/ui';
import { NAME_SORT_LABEL, NUMBER_SORT_LABEL, SORT_BY_LABEL } from '@/features/pokemon/constants/constants';

export function Filter() {
  const { sortBy, setSortBy } = usePokemonStore(
    useShallow((state) => ({
      sortBy: state.sortBy,
      setSortBy: state.setSortBy,
    }))
  );
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSortChange = (value: 'number' | 'name') => {
    if (sortBy === value) {
      setSortBy(null);
    } else {
      setSortBy(value);
    }
    setIsOpen(false);
  };

  const getIconComponent = () => {
    if (sortBy === 'number') return TagIcon;
    if (sortBy === 'name') return TextFormatIcon;
    return SortIcon;
  };

  const IconComponent = getIconComponent();

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 inline-flex items-center justify-center text-gray-medium transition-colors duration-200 bg-white rounded-2xl p-1 drop-shadow-2dp hover:shadow-drop-6dp"
        aria-label="Sort by"
      >
        <IconComponent size={24} color={colors.identity.primary} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 z-50 w-28 bg-white rounded-lg shadow-drop-6dp overflow-hidden">
   
          <div 
            className="px-5 py-4 bg-primary"
          >
            <Typography variant="subtitle2" className="text-white capitalize">
             {SORT_BY_LABEL}
            </Typography>
          </div>

 
          <div className="p-3 space-y-2">
       
            <button
              type="button"
              className="flex items-center cursor-pointer w-full text-left"
              aria-label="Sort by number"
              onClick={() => handleSortChange('number')}
            >
              <input
                type="radio"
                name="sortBy"
                value="number"
                checked={sortBy === 'number'}
                readOnly
                className="sr-only"
              />
              <div className="flex items-center gap-2 w-full">
                <div
                  className={cn("flex items-center justify-center rounded-full border-2 w-5 h-5 border-primary", sortBy === 'number' ? 'bg-primary' : 'bg-white')}
                >
                  {sortBy === 'number' && (
                    <div
                      className="rounded-full h-2.5 w-2.5 bg-white"
                    />
                  )}
                </div>
                <Typography
                  variant="body3"
                  className="text-gray-dark"
                >
                  {NUMBER_SORT_LABEL}
                </Typography>
              </div>
            </button>

    
            <button
              type="button"
              className="flex items-center cursor-pointer w-full text-left"
              aria-label="Sort by name"
              onClick={() => handleSortChange('name')}
            >
              <input
                type="radio"
                name="sortBy"
                value="name"
                checked={sortBy === 'name'}
                readOnly
                className="sr-only"
              />
              <div className="flex items-center gap-2 w-full">
                <div
                  className={cn("flex items-center justify-center rounded-full border-2 w-5 h-5 border-primary", sortBy === 'name' ? 'bg-primary' : 'bg-white')}
                >
                  {sortBy === 'name' && (
                    <div
                      className="rounded-full h-2.5 w-2.5 bg-white"
                    />
                  )}
                </div>
                <Typography
                  variant="body3"
                  className="text-gray-dark"
                >
                    {NAME_SORT_LABEL}
                </Typography>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
