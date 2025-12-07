import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ModalWaitlist from '@/components/ModalWaitlist';

// Mock fetch
global.fetch = jest.fn();

describe('ModalWaitlist Component', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockRejectedValue(new Error('API not available'));
    localStorage.clear();
  });

  it('renders modal when isOpen is true', () => {
    render(<ModalWaitlist isOpen={true} onClose={mockOnClose} />);
    expect(screen.getByText('Join The Waitlist')).toBeInTheDocument();
  });

  it('does not render modal when isOpen is false', () => {
    render(<ModalWaitlist isOpen={false} onClose={mockOnClose} />);
    expect(screen.queryByText('Join The Waitlist')).not.toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    const user = userEvent.setup();
    render(<ModalWaitlist isOpen={true} onClose={mockOnClose} />);

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Email is required/i)).toBeInTheDocument();
    });
  });

  it('validates email format', async () => {
    const user = userEvent.setup();
    render(<ModalWaitlist isOpen={true} onClose={mockOnClose} />);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /submit/i });

    await user.type(nameInput, 'Test User');
    await user.type(emailInput, 'invalid-email');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  it('submits form with valid data and shows success', async () => {
    const user = userEvent.setup();
    render(<ModalWaitlist isOpen={true} onClose={mockOnClose} />);

    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole('button', { name: /submit/i });

    await user.type(nameInput, 'Test User');
    await user.type(emailInput, 'test@example.com');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Thank you!/i)).toBeInTheDocument();
      expect(screen.getByText(/You've been added to the waitlist/i)).toBeInTheDocument();
    });
  });

  it('closes modal when close button is clicked', async () => {
    const user = userEvent.setup();
    render(<ModalWaitlist isOpen={true} onClose={mockOnClose} />);

    const closeButton = screen.getByLabelText(/close modal/i);
    await user.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});

