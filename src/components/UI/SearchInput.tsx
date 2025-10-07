import React from 'react';
import { Search } from 'lucide-react';
interface SearchInputProps {
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit?: (e: React.FormEvent) => void;
  className?: string;
}
const SearchInput: React.FC<SearchInputProps> = ({
  placeholder,
  value,
  onChange,
  onSubmit,
  className = ''
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(e);
    }
  };
  return <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <input type="text" placeholder={placeholder} value={value} onChange={onChange} className="w-full py-3 px-4 pr-12 bg-white dark:bg-secondary-800 border border-secondary-300 dark:border-secondary-700 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:text-white" />
      <button type="submit" className="absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400" aria-label="Search">
        <Search className="h-5 w-5" />
      </button>
    </form>;
};
export default SearchInput;