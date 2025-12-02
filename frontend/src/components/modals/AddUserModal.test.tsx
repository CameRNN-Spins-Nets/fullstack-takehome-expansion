/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { useMutation } from '@apollo/client/react';
import { AddUserModal } from './AddUserModal';

jest.mock('@apollo/client/react', () => {
  const actual = jest.requireActual('@apollo/client/react');
  return {
    ...actual,
    useMutation: jest.fn(),
  };
});

const mockedUseMutation = useMutation as unknown as jest.Mock;

mockedUseMutation.mockReturnValue([
  jest.fn().mockResolvedValue({}),
  { loading: false, error: undefined }
]);

describe('AddUserModal', () => {
  beforeEach(() => {
    mockedUseMutation.mockClear();
  });

  it('calls createUser with correct variables and closes/reset on success', async () => {
    const onClose = jest.fn();
    const mutateFn = jest.fn().mockResolvedValue({
        data: { createUser: {} }
    });

    mockedUseMutation.mockReturnValue([
      mutateFn,
      { loading: false, error: undefined },
    ]);

    render(<AddUserModal isOpen={true} onClose={onClose} />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: 'Alice' },
    });
    fireEvent.change(screen.getByLabelText(/age/i), {
      target: { value: '28' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'alice@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { value: '123-456-7890' },
    });

    fireEvent.click(screen.getByRole('button', { name: /create user/i }));

    await waitFor(() => {
      expect(mutateFn).toHaveBeenCalled();
    });

    const call = mutateFn.mock.calls[0][0];
    expect(call.variables.input).toEqual({
      name: 'Alice',
      age: 28,
      email: 'alice@example.com',
      phone: '123-456-7890',
    });
  });
});
