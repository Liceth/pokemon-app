import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Filter } from './filter';

// Mock Zustand store
const mockSetSortBy = jest.fn();
const mockUsePokemonStore = jest.fn();

jest.mock('@/features/pokemon/store/pokemon-store', () => ({
  usePokemonStore: (selector: (state: unknown) => unknown) => {
    return mockUsePokemonStore(selector);
  },
}));

jest.mock('zustand/react/shallow', () => ({
  useShallow: (fn: (state: unknown) => unknown) => fn,
}));

// Mock UI components
jest.mock('@pokemon-app/ui', () => ({
  SortIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="sort-icon" data-size={size} data-color={color}>
      SortIcon
    </div>
  ),
  TagIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="tag-icon" data-size={size} data-color={color}>
      TagIcon
    </div>
  ),
  TextFormatIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="text-format-icon" data-size={size} data-color={color}>
      TextFormatIcon
    </div>
  ),
  Typography: ({ children, variant }: { children: React.ReactNode; variant?: string }) => (
    <span data-testid={`typography-${variant || 'default'}`}>{children}</span>
  ),
  cn: (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' '),
  colors: {
    identity: {
      primary: '#DC0A2D',
    },
  },
}));

// Mock constants
jest.mock('@/features/pokemon/constants/constants', () => ({
  NAME_SORT_LABEL: 'Name',
  NUMBER_SORT_LABEL: 'Number',
  SORT_BY_LABEL: 'Sort by :',
}));

describe('Filter', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: null as 'number' | 'name' | null,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });
  });

  it('renders filter button', () => {
    const { getByLabelText } = render(<Filter />);

    expect(getByLabelText('Sort by')).toBeInTheDocument();
  });

  it('shows SortIcon when no sort is selected', () => {
    const { getByTestId } = render(<Filter />);

    expect(getByTestId('sort-icon')).toBeInTheDocument();
  });

  it('shows TagIcon when sortBy is number', () => {
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: 'number' as const,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });

    const { getByTestId } = render(<Filter />);

    expect(getByTestId('tag-icon')).toBeInTheDocument();
  });

  it('shows TextFormatIcon when sortBy is name', () => {
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: 'name' as const,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });

    const { getByTestId } = render(<Filter />);

    expect(getByTestId('text-format-icon')).toBeInTheDocument();
  });

  it('opens dropdown when button is clicked', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    expect(getByText('Sort by :')).toBeInTheDocument();
    expect(getByText('Number')).toBeInTheDocument();
    expect(getByText('Name')).toBeInTheDocument();
  });

  it('closes dropdown when clicking outside', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, queryByText } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    expect(getByText('Sort by :')).toBeInTheDocument();

    // Click outside the dropdown
    await user.click(document.body);

    expect(queryByText('Sort by :')).not.toBeInTheDocument();
  });

  it('calls setSortBy with number when clicking number option', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByLabelText: getByLabel } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const numberOption = getByLabel('Sort by number');
    await user.click(numberOption);

    expect(mockSetSortBy).toHaveBeenCalledWith('number');
  });

  it('calls setSortBy with name when clicking name option', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const nameOption = getByLabelText('Sort by name');
    await user.click(nameOption);

    expect(mockSetSortBy).toHaveBeenCalledWith('name');
  });

  it('calls setSortBy with null when clicking already selected option', async () => {
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: 'number' as const,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });

    const user = userEvent.setup();
    const { getByLabelText } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const numberOption = getByLabelText('Sort by number');
    await user.click(numberOption);

    expect(mockSetSortBy).toHaveBeenCalledWith(null);
  });

  it('closes dropdown after selecting an option', async () => {
    const user = userEvent.setup();
    const { getByLabelText, queryByText } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const numberOption = getByLabelText('Sort by number');
    await user.click(numberOption);

    expect(queryByText('Sort by :')).not.toBeInTheDocument();
  });

  it('shows checked state for number option when sortBy is number', async () => {
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: 'number' as const,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });

    const user = userEvent.setup();
    const { getByLabelText, container } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const numberRadio = container.querySelector('input[value="number"]') as HTMLInputElement;
    expect(numberRadio).toBeInTheDocument();
    expect(numberRadio.checked).toBe(true);
  });

  it('shows checked state for name option when sortBy is name', async () => {
    mockUsePokemonStore.mockImplementation((selector) => {
      const state = {
        sortBy: 'name' as const,
        setSortBy: mockSetSortBy,
      };
      return selector(state);
    });

    const user = userEvent.setup();
    const { getByLabelText, container } = render(<Filter />);

    const button = getByLabelText('Sort by');
    await user.click(button);

    const nameRadio = container.querySelector('input[value="name"]') as HTMLInputElement;
    expect(nameRadio).toBeInTheDocument();
    expect(nameRadio.checked).toBe(true);
  });
});

