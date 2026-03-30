import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from '../components/Button';

describe('Button Component', () => {
  test('renders button and responds to click with API mock', async () => {
    const mockOnClick = vi.fn();
    const mockFetch = vi.fn().mockResolvedValue('Mocked API Data');

    render(<Button onClick={mockOnClick} fetchMock={mockFetch}>Click Me</Button>);
    
    // Test Component render
    const buttonElement = screen.getByText(/Click Me/i);
    expect(buttonElement).toBeInTheDocument();

    // Test Button click
    fireEvent.click(buttonElement);
    expect(mockOnClick).toHaveBeenCalledTimes(1);

    // Test API mock result
    const resultElement = await screen.findByTestId('fetch-result');
    expect(resultElement).toHaveTextContent('Mocked API Data');
  });
});
