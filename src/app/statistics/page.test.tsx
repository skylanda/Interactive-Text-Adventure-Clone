import React from 'react';
import { render } from '@testing-library/react';
import Page from './page';

describe('Page component', () => {
  it('renders without crashing', () => {
    const { getByText } = render(<Page />);
    expect(getByText('Confinement Statistics')).toBeInTheDocument();
    expect(getByText('Current Run')).toBeInTheDocument();
    expect(getByText('Lifetime Statistics')).toBeInTheDocument();
    expect(getByText('Global Stats')).toBeInTheDocument();
  });
}); 