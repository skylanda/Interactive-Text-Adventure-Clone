import React from 'react';
import { render } from '@testing-library/react';
import Page from './page';

describe('Page component', () => {
  it('renders without crashing', () => {
    const { getByText } = render(<Page />);
    expect(getByText('About Confinement')).toBeInTheDocument();
    expect(getByText('Controls')).toBeInTheDocument();
    expect(getByText('Story')).toBeInTheDocument();
    expect(getByText('Future of the Game')).toBeInTheDocument();
  });
}); 