/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { useQuery } from '@apollo/client/react';
import { Table } from './Table';

jest.mock('@apollo/client/react', () => ({
  useQuery: jest.fn(() => ({
    data: { users: [] },
    loading: false,
    error: undefined,
    refetch: jest.fn(),
  })),
  useMutation: jest.fn(() => [
    jest.fn().mockResolvedValue({ data: {} }),
    { loading: false, error: undefined },
  ]),
  ApolloProvider: ({ children }: any) => children,
}));

const mockedUseQuery = useQuery as unknown as jest.Mock;

mockedUseQuery.mockReturnValue({
    data: { users: [] },
    loading: false,
    error: undefined
})

describe('Table', () => {
  beforeEach(() => {
    mockedUseQuery.mockClear();
  });

  it('renders base user data and postsCount while posts query is loading', async () => {
    // First call: GetUsersDocument
    mockedUseQuery
      .mockReturnValueOnce({
        data: {
          users: [
            {
              __typename: 'User',
              id: 1,
              name: 'John Doe',
              age: 25,
              email: 'john@example.com',
              phone: '123-456',
              postsCount: 3,
            },
          ],
        },
        loading: false,
        error: undefined,
      })
      // Second call: GetUsersAndPostsDocument (loading)
      .mockReturnValueOnce({
        data: undefined,
        loading: true,
        error: undefined,
      });

    render(<Table />);

    // Base data columns
    expect(await screen.findByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();

    // Posts column shows postsCount and loading state (spinner)
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('switches Posts column to show posts once second query resolves', async () => {
    mockedUseQuery
      // GetUsersDocument
      .mockReturnValueOnce({
        data: {
          users: [
            {
              __typename: 'User',
              id: 1,
              name: 'John Doe',
              age: 25,
              email: 'john@example.com',
              phone: '123-456',
              postsCount: 2,
            },
          ],
        },
        loading: false,
        error: undefined,
      })
      // GetUsersAndPostsDocument
      .mockReturnValueOnce({
        data: {
          users: [
            {
              __typename: 'User',
              id: 1,
              name: 'John Doe',
              age: 25,
              email: 'john@example.com',
              phone: '123-456',
              postsCount: 2,
              posts: [
                {
                  __typename: 'Post',
                  id: 10,
                  title: 'First post',
                  content: 'Body 1',
                  createdAt: null,
                  updatedAt: null,
                },
                {
                  __typename: 'Post',
                  id: 11,
                  title: 'Second post',
                  content: null,
                  createdAt: null,
                  updatedAt: null,
                },
              ],
            },
          ],
        },
        loading: false,
        error: undefined,
      });

    render(<Table />);

    // Wait for row to appear
    await screen.findByText('John Doe');

    // PostsCell should now be rendered; count still shows
    expect(screen.getByText('2')).toBeInTheDocument();
    // Titles from PostsCell hover content should be in the DOM
    expect(screen.getByText('First post')).toBeInTheDocument();
    expect(screen.getByText('Second post')).toBeInTheDocument();
  });
});
