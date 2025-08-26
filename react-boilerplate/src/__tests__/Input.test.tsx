import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

import { Input } from '@/components/ui/Input';

describe('Input', () => {
  it('renders with label', () => {
    render(<Input name="test" label="Test Label" />);
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('renders without label', () => {
    render(<Input name="test" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input).not.toHaveAttribute('aria-labelledby');
  });

  it('shows error message', () => {
    render(<Input name="test" label="Test" error="This field is required" />);
    
    expect(screen.getByText('This field is required')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('handles value changes', () => {
    const handleChange = jest.fn();
    render(<Input name="test" onChange={handleChange} />);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'new value' } });
    
    expect(handleChange).toHaveBeenCalledWith('new value');
  });

  it('renders as textarea when type is textarea', () => {
    render(<Input name="test" type="textarea" />);
    
    expect(screen.getByRole('textbox')).toHaveClass('input');
  });

  it('applies custom className', () => {
    render(<Input name="test" className="custom-class" />);
    
    expect(screen.getByRole('textbox')).toHaveClass('custom-class');
  });

  it('shows required indicator when required', () => {
    render(<Input name="test" label="Test" required />);
    
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    render(<Input name="test" disabled />);
    
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('has correct placeholder', () => {
    render(<Input name="test" placeholder="Enter text here" />);
    
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', 'Enter text here');
  });
}); 