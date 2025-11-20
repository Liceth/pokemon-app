import {  CloseIcon, SearchIcon, colors, getGrayscaleColor } from "@pokemon-app/ui";

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function Search({ value, onChange, placeholder = 'Search' }: Readonly<SearchProps>) {
  return (
    <div 
      className="flex items-center bg-white rounded-2xl shadow-inner-2dp h-8 gap-2 py-2 pl-3 pr-4 hover:shadow-drop-6dp"
      data-testid="search-input"
    >
      <SearchIcon size={16} color={colors.identity.primary} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent border-none outline-none text-sm search-input"
        style={{ 
          color: getGrayscaleColor('medium'),
        }}
      />
      {value && (
       <button
       id='search-clear-button'
       type='button'
       className='inline-flex text-gray-medium transition-colors duration-200 hover:!bg-primary-hover rounded-lg p-1'
       onClick={() => onChange('')}
     >
          <CloseIcon size={16} color={colors.identity.primary} />
        </button>
      )}
    </div>
  );
}