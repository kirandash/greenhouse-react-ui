import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { Checkbox } from '../Checkbox';

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    const { getByRole } = render(<Checkbox />);
    const checkbox = getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-checked', 'false');
  });

  it('renders checked', () => {
    const { getByRole } = render(<Checkbox checked />);
    const checkbox = getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-checked', 'true');
  });

  it('renders disabled', () => {
    const { getByRole } = render(<Checkbox disabled />);
    const checkbox = getByRole('checkbox');
    expect(checkbox).toBeDisabled();
  });

  it('calls onChange when clicked', () => {
    const onChange = jest.fn();
    const { getByRole } = render(<Checkbox onChange={onChange} />);
    const checkbox = getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('does not call onChange when disabled', () => {
    const onChange = jest.fn();
    const { getByRole } = render(<Checkbox disabled onChange={onChange} />);
    const checkbox = getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('renders error style when error is true', () => {
    const { getByRole } = render(<Checkbox error />);
    const checkbox = getByRole('checkbox');
    expect(checkbox.className).toMatch(/border-red/);
  });

  it('renders error style when checked and error is true', () => {
    const { getByRole } = render(<Checkbox checked error />);
    const checkbox = getByRole('checkbox');
    expect(checkbox.className).toMatch(/bg-red/);
  });
});
