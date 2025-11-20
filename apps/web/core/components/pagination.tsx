'use client';

import { ChevronLeftIcon, ChevronRightIcon, cn } from '@pokemon-app/ui';
import { LoadingSpinner } from './loading-spinner';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  className?: string;
  showLoadingSpinner?: boolean;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading = false,
  className,
  showLoadingSpinner = true,
}: Readonly<PaginationProps>) {
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;
  const nextPageNumber = hasNext ? currentPage + 1 : currentPage;

  const handlePrev = () => {
    if (hasPrev) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className={cn('flex items-center justify-center gap-6 p-4 pb-0', className)}>
      <div className="flex items-center gap-3">
        <button
          onClick={handlePrev}
          disabled={!hasPrev}
          className={cn(
            'text-base font-normal',
            hasPrev
              ? 'text-gray-medium cursor-pointer hover:text-gray-dark'
              : 'text-gray-light cursor-not-allowed'
          )}
          aria-label="Previous page"
        >
          <div
            className={cn(
              'w-6 h-6 rounded p-1 flex items-center justify-center transition-colors',
              hasPrev && 'hover:bg-primary-100'
            )}
          >
            <ChevronLeftIcon
              size={24}
              color={hasPrev ? 'medium' : 'light'}
            />
          </div>
        </button>

        <span className="text-base font-bold text-gray-dark">{currentPage}</span>

        <span className="!text-gray-medium">|</span>

        <span
          className={cn(
            'text-base font-normal',
            hasNext ? 'text-gray-medium' : 'text-gray-light'
          )}
        >
          {nextPageNumber}
        </span>

        <button
          onClick={handleNext}
          disabled={!hasNext}
          className={cn(
            'text-base font-normal',
            hasNext
              ? 'text-gray-medium hover:text-gray-dark cursor-pointer'
              : 'text-gray-light cursor-not-allowed'
          )}
          aria-label="Next page"
        >
          <div
            className={cn(
              'w-6 h-6 rounded p-1 flex items-center justify-center transition-colors',
              hasNext && 'hover:bg-primary-100'
            )}
          >
            <ChevronRightIcon
              size={24}
              color={hasNext ? 'medium' : 'light'}
            />
          </div>
        </button>
      </div>
      {isLoading && showLoadingSpinner && (
        <div className="flex items-center">
          <LoadingSpinner width={20} height={20} />
        </div>
      )}
    </div>
  );
}

