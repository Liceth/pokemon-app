'use client';

import { useShallow } from 'zustand/react/shallow';
import { usePokemonStore } from '../../store/pokemon-store';
import { Pagination } from '@/core/components/pagination';

interface PokemonPaginationProps {
  totalPages: number;
}

export function PokemonPagination({ totalPages }: Readonly<PokemonPaginationProps>) {
  const { currentPage, setPage, isLoading, setLoading } = usePokemonStore(
    useShallow((state) => ({
      currentPage: state.currentPage,
      setPage: state.setPage,
      isLoading: state.isLoading,
      setLoading: state.setLoading,
    }))
  );

  const handlePageChange = (page: number) => {
    setLoading(true);
    setPage(page);
  };

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      isLoading={isLoading}
      data-testid="pokemon-pagination"
    />
  );
}

