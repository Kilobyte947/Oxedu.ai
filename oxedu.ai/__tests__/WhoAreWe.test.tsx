import { render, screen } from '@testing-library/react';
import WhoAreWe from '@/components/WhoAreWe';

// Mock the useRevealOnScroll hook
jest.mock('@/hooks/useRevealOnScroll', () => ({
  useRevealOnScroll: () => ({
    ref: { current: null },
    isVisible: true,
  }),
}));

describe('WhoAreWe Component', () => {
  it('renders the section title', () => {
    render(<WhoAreWe />);
    expect(screen.getByText('Who Are We')).toBeInTheDocument();
  });

  it('renders all three feature points', () => {
    render(<WhoAreWe />);
    expect(
      screen.getByText(/Core team from top global universities/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/World's leading cross-cultural education platform/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/AI empowers education innovation/)
    ).toBeInTheDocument();
  });
});

