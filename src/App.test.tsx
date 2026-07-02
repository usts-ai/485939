import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le tableau de bord AppFlow', () => {
  render(<App />);
  const elements = screen.getAllByText(/application en temps reel/i);
  expect(elements.length).toBeGreaterThan(0);
});
