/**
 * @jest-environment jsdom
 */

import React from 'react';
import { render } from '@testing-library/react';
import { LoadingSpinner } from './LoadingSpinner';

describe('LoadingSpinner', () => {
  it('has correct tailwind classes for overlay and animation', () => {
    const { container } = render(
      <div className="group relative inline-flex items-center">
        <span className="peer">X</span>
        <LoadingSpinner />
      </div>
    );

    const wrapper = container.querySelector(
      '.absolute.left-full.ml-2.top-1\\/2.-translate-y-1\\/2.opacity-0.peer-hover\\:opacity-100'
    );
    expect(wrapper).not.toBeNull();

    const spinner = container.querySelector(
      '.h-6.w-6.border-2.border-blue-500.border-t-transparent.rounded-full.animate-spin'
    );
    expect(spinner).not.toBeNull();
  });
});
