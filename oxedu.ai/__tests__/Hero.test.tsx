import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from '@/components/Hero';

// Mock the useRevealOnScroll hook
jest.mock('@/hooks/useRevealOnScroll', () => ({
  useRevealOnScroll: () => ({
    ref: { current: null },
    isVisible: true,
  }),
}));

describe('Hero Component', () => {
  it('renders the hero section with headline', () => {
    render(<Hero />);
    expect(screen.getByText('OXEDU')).toBeInTheDocument();
    expect(screen.getByText('AI Educational Agents')).toBeInTheDocument();
  });

  it('renders the subtext paragraph', () => {
    render(<Hero />);
    expect(
      screen.getByText(/AI-powered education platform with emotional recognition/)
    ).toBeInTheDocument();
  });

  it('renders the CTA button', () => {
    render(<Hero />);
    const button = screen.getByRole('button', { name: /join the waitlist/i });
    expect(button).toBeInTheDocument();
  });

  it('opens modal when CTA button is clicked', async () => {
    const user = userEvent.setup();
    render(<Hero />);

    const button = screen.getByRole('button', { name: /join the waitlist/i });
    await user.click(button);

    await waitFor(() => {
      expect(screen.getByText('Join The Waitlist')).toBeInTheDocument();
    });
  });
});

