import { FiSearch } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';

interface NoResultsProps {
  onClearFilters: () => void;
}

export const NoResults = ({ onClearFilters }: NoResultsProps) => {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center py-20">
      <FiSearch className="h-16 w-16 text-neutral/20" />
      <h2 className="mt-6 font-clash text-xl font-semibold text-dark">
        No vehicles match your filters
      </h2>
      <p className="mt-2 max-w-md text-center font-inter text-sm text-neutral">
        Try adjusting your search or browse all our available vehicles.
      </p>
      <div className="mt-6">
        <Button variant="outline" onClick={onClearFilters} className="border-dark/20 text-dark hover:bg-dark/5">
          Clear Filters
        </Button>
      </div>
    </div>
  );
};
