import { render, screen } from '@testing-library/react';
import ContactFooter from '@/components/ContactFooter';

// Mock the useRevealOnScroll hook
jest.mock('@/hooks/useRevealOnScroll', () => ({
  useRevealOnScroll: () => ({
    ref: { current: null },
    isVisible: true,
  }),
}));

describe('ContactFooter Component', () => {
  it('renders the welcome message', () => {
    render(<ContactFooter />);
    expect(
      screen.getByText(/We welcome all business cooperation and general inquiries/)
    ).toBeInTheDocument();
  });

  it('renders the contact email link', () => {
    render(<ContactFooter />);
    const emailLink = screen.getByRole('link', { name: /info@oxedu\.ai/i });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', 'mailto:info@oxedu.ai');
  });

  it('renders the footer note', () => {
    render(<ContactFooter />);
    expect(
      screen.getByText(/Founded in June 2025, OxEdu AI team hearts with you/)
    ).toBeInTheDocument();
  });
});

