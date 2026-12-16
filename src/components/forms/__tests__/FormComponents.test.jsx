import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FormField, TextInput, PasswordInput, CheckboxInput, FormError } from '../index';

describe('Reusable Form Components', () => {
  it('renders FormField with label, required marker, and accessible error message', () => {
    render(
      <FormField id="guest-email" label="Email Address" error="Invalid email" required>
        <TextInput id="guest-email" value="" onChange={() => {}} error="Invalid email" />
      </FormField>
    );

    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid email');
  });

  it('toggles password visibility and displays strength meter in PasswordInput', async () => {
    const user = userEvent.setup();
    render(
      <PasswordInput
        id="pwd"
        value="StrongPass1!"
        onChange={() => {}}
        showStrengthMeter={true}
      />
    );

    const input = screen.getByPlaceholderText('••••••••');
    expect(input).toHaveAttribute('type', 'password');
    expect(screen.getByText('Strong')).toBeInTheDocument();

    const toggleButton = screen.getByRole('button', { name: /show password/i });
    await user.click(toggleButton);
    expect(input).toHaveAttribute('type', 'text');
  });

  it('handles CheckboxInput toggling and FormError banner', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <div>
        <FormError message="Submission failed" />
        <CheckboxInput
          id="terms"
          checked={false}
          onChange={handleChange}
          label="Accept terms"
        />
      </div>
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Submission failed');
    await user.click(screen.getByLabelText(/Accept terms/i));
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
