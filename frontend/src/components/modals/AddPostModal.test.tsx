/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { useMutation } from '@apollo/client/react';
import { AddPostModal } from './AddPostModal';

// Mock the apollo hook used inside AddPostModal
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
])

describe('AddPostModal', () => {
  beforeEach(() => {
    mockedUseMutation.mockClear();
  });

  it('submits correct input and closes on success', async () => {
    const onClose = jest.fn();
    const mutateFn = jest.fn().mockResolvedValue({});
    // Simulate Apollo’s useMutation return tuple: [mutate, result]
    mockedUseMutation.mockReturnValue([
      async (options: any) => {
        await mutateFn(options);
        // simulate onCompleted side effect
        onClose();
        return {};
      },
      { loading: false, error: undefined },
    ]);

    const userId = 42;
    const userName = 'John Doe';

    render(
      <AddPostModal
        isOpen={true}
        onClose={onClose}
        userId={userId}
        userName={userName}
      />
    );

    // Header includes userName
    expect(
      screen.getByText(new RegExp(`Add Post for ${userName}`, 'i'))
    ).toBeInTheDocument();

    // Fill title and content
    fireEvent.change(screen.getByLabelText(/title/i), {
      target: { value: 'My Post Title' },
    });
    fireEvent.change(screen.getByLabelText(/content/i), {
      target: { value: 'My post body' },
    });

    // Click "Create Post"
    fireEvent.click(screen.getByRole('button', { name: /create post/i }));

    // Ensure mutation called with correct variables
    await waitFor(() => {
      expect(mutateFn).toHaveBeenCalled();
    });

    const call = mutateFn.mock.calls[0][0];
    expect(call.variables.input).toEqual({
      userId,
      title: 'My Post Title',
      content: 'My post body',
    });

    // onClose should have been called (simulated onCompleted)
    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });
  });

  it('returns null when isOpen is false', () => {
    const { container } = render(
      <AddPostModal
        isOpen={false}
        onClose={jest.fn()}
        userId={1}
        userName="Jane"
      />
    );
    expect(container.firstChild).toBeNull();
  });
});
