import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../../../context/ToastContext';
import { AuthProvider } from '../../../context/AuthContext';
import { LoginPage } from '../LoginPage';

const renderLogin = () =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </ToastProvider>
    </MemoryRouter>
  );

describe('LoginPage form validation', () => {
  it('shows validation errors when submitted empty', async () => {
    const user = userEvent.setup();
    renderLogin();

    const signInBtn = screen.getByRole('button', { name: /^Sign In$/i });
    await user.click(signInBtn);

    expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();
    expect(screen.getByText(/Password is required/i)).toBeInTheDocument();
  });

  it('shows invalid email error when email format is incorrect', async () => {
    const user = userEvent.setup();
    renderLogin();

    await user.type(screen.getByLabelText(/Email address/i), 'invalid-email');
    await user.type(screen.getByLabelText(/^Password/i), '123456');
    await user.click(screen.getByRole('button', { name: /^Sign In$/i }));

    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
  });
});
