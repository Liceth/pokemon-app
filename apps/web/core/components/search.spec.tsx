import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Search } from './search';

// Mock UI components
jest.mock('@pokemon-app/ui', () => ({
  SearchIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="search-icon" data-size={size} data-color={color}>
      SearchIcon
    </div>
  ),
  CloseIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="close-icon" data-size={size} data-color={color}>
      CloseIcon
    </div>
  ),
  colors: {
    identity: {
      primary: '#DC0A2D',
    },
  },
  getGrayscaleColor: (color: string) => {
    const colorMap: Record<string, string> = {
      medium: '#666666',
      dark: '#212121',
      light: '#E0E0E0',
    };
    return colorMap[color] || color;
  },
}));

describe('Search', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search input with default placeholder', () => {
    const { getByPlaceholderText, getByTestId } = render(
      <Search value="" onChange={mockOnChange} />
    );

    expect(getByPlaceholderText('Search')).toBeInTheDocument();
    expect(getByTestId('search-input')).toBeInTheDocument();
    expect(getByTestId('search-icon')).toBeInTheDocument();
  });

  it('renders search input with custom placeholder', () => {
    const { getByPlaceholderText } = render(
      <Search value="" onChange={mockOnChange} placeholder="Search pokemon..." />
    );

    expect(getByPlaceholderText('Search pokemon...')).toBeInTheDocument();
  });

  it('renders input with value', () => {
    const { getByDisplayValue } = render(
      <Search value="bulbasaur" onChange={mockOnChange} />
    );

    expect(getByDisplayValue('bulbasaur')).toBeInTheDocument();
  });

  it('calls onChange when input value changes', async () => {
    const user = userEvent.setup();
    const { getByPlaceholderText } = render(
      <Search value="" onChange={mockOnChange} />
    );

    const input = getByPlaceholderText('Search') as HTMLInputElement;
    await user.type(input, 'test');

    // onChange is called for each character typed
    expect(mockOnChange).toHaveBeenCalled();
    // Verify it was called with the last character value
    const calls = mockOnChange.mock.calls;
    expect(calls.length).toBeGreaterThan(0);
    expect(calls[calls.length - 1][0]).toContain('t'); // Last character should be 't'
  });

  it('shows clear button when value exists', () => {
    const { getByTestId, getByRole } = render(
      <Search value="bulbasaur" onChange={mockOnChange} />
    );

    expect(getByTestId('close-icon')).toBeInTheDocument();
    const clearButton = getByRole('button');
    expect(clearButton).toHaveAttribute('id', 'search-clear-button');
  });

  it('hides clear button when value is empty', () => {
    const { queryByTestId } = render(
      <Search value="" onChange={mockOnChange} />
    );

    expect(queryByTestId('close-icon')).not.toBeInTheDocument();
  });

  it('clears value when clear button is clicked', async () => {
    const user = userEvent.setup();
    const { getByRole } = render(
      <Search value="bulbasaur" onChange={mockOnChange} />
    );

    const clearButton = getByRole('button');
    await user.click(clearButton);

    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(mockOnChange).toHaveBeenCalledWith('');
  });

  it('renders search icon with correct props', () => {
    const { getByTestId } = render(
      <Search value="" onChange={mockOnChange} />
    );

    const searchIcon = getByTestId('search-icon');
    expect(searchIcon).toHaveAttribute('data-size', '16');
  });
});

