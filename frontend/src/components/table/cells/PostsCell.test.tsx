/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import { PostsCell } from './PostsCell';

describe('PostsCell', () => {
  it('shows 0 and add button when posts is empty', () => {
    render(
      <PostsCell posts={[]} userId={1} userName="John" onAddPost={jest.fn()} />
    );

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /\+/i })).toBeInTheDocument();
  });

  it('shows count and post titles for non-empty posts', () => {
    render(
      <PostsCell
        posts={[
          { id: 1, title: 'A', content: 'c1', createdAt: null, updatedAt: null, __typename: 'Post' },
          { id: 2, title: 'B', content: null, createdAt: null, updatedAt: null, __typename: 'Post' },
        ]}
        userId={1}
        userName="John"
        onAddPost={jest.fn()}
      />
    );

    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('B')).toBeInTheDocument();
    // Depending on your implementation, check for "No content" text:
    // expect(screen.getByText(/no content/i)).toBeInTheDocument();
  });
});
