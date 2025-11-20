import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './pagination';

// Mock UI components
jest.mock('@pokemon-app/ui', () => ({
  ChevronLeftIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="chevron-left-icon" data-size={size} data-color={color}>
      Left
    </div>
  ),
  ChevronRightIcon: ({ size, color }: { size: number; color: string }) => (
    <div data-testid="chevron-right-icon" data-size={size} data-color={color}>
      Right
    </div>
  ),
  cn: (...classes: (string | boolean | undefined)[]) => classes.filter(Boolean).join(' '),
}));

jest.mock('./loading-spinner', () => ({
  LoadingSpinner: ({ width, height }: { width: number; height: number }) => (
    <div data-testid="loading-spinner" data-width={width} data-height={height}>
      Loading
    </div>
  ),
}));

describe('Pagination', () => {
  const mockOnPageChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders current page and next page number', () => {
    const { getByText } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    expect(getByText('2')).toBeInTheDocument();
    expect(getByText('3')).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    const { getByLabelText } = render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = getByLabelText('Previous page');
    expect(prevButton).toBeDisabled();
  });

  it('disables next button on last page', () => {
    const { getByLabelText } = render(
      <Pagination
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = getByLabelText('Next page');
    expect(nextButton).toBeDisabled();
  });

  it('enables previous button when not on first page', () => {
    const { getByLabelText } = render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = getByLabelText('Previous page');
    expect(prevButton).not.toBeDisabled();
  });

  it('enables next button when not on last page', () => {
    const { getByLabelText } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = getByLabelText('Next page');
    expect(nextButton).not.toBeDisabled();
  });

  it('calls onPageChange when clicking previous button', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(
      <Pagination
        currentPage={3}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = getByLabelText('Previous page');
    await user.click(prevButton);

    expect(mockOnPageChange).toHaveBeenCalledTimes(1);
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange when clicking next button', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = getByLabelText('Next page');
    await user.click(nextButton);

    expect(mockOnPageChange).toHaveBeenCalledTimes(1);
    expect(mockOnPageChange).toHaveBeenCalledWith(3);
  });

  it('does not call onPageChange when clicking disabled previous button', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(
      <Pagination
        currentPage={1}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const prevButton = getByLabelText('Previous page');
    await user.click(prevButton);

    expect(mockOnPageChange).not.toHaveBeenCalled();
  });

  it('does not call onPageChange when clicking disabled next button', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = render(
      <Pagination
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    const nextButton = getByLabelText('Next page');
    await user.click(nextButton);

    expect(mockOnPageChange).not.toHaveBeenCalled();
  });

  it('shows loading spinner when isLoading is true', () => {
    const { getByTestId } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        isLoading={true}
      />
    );

    expect(getByTestId('loading-spinner')).toBeInTheDocument();
  });

  it('hides loading spinner when isLoading is false', () => {
    const { queryByTestId } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        isLoading={false}
      />
    );

    expect(queryByTestId('loading-spinner')).not.toBeInTheDocument();
  });

  it('hides loading spinner when showLoadingSpinner is false', () => {
    const { queryByTestId } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        isLoading={true}
        showLoadingSpinner={false}
      />
    );

    expect(queryByTestId('loading-spinner')).not.toBeInTheDocument();
  });

  it('shows next page number correctly when on last page', () => {
    const { getAllByText } = render(
      <Pagination
        currentPage={5}
        totalPages={5}
        onPageChange={mockOnPageChange}
      />
    );

    // When on last page, nextPageNumber equals currentPage, so both show "5"
    const pageNumbers = getAllByText('5');
    expect(pageNumbers.length).toBeGreaterThanOrEqual(1);
  });

  it('renders with custom className', () => {
    const { container } = render(
      <Pagination
        currentPage={2}
        totalPages={5}
        onPageChange={mockOnPageChange}
        className="custom-class"
      />
    );

    const paginationDiv = container.firstChild;
    expect(paginationDiv).toHaveClass('custom-class');
  });
});

