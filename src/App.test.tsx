import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders 2048 game', () => {
  render(<App />);
  const titleElement = screen.getByRole('heading', { name: '2048' });
  expect(titleElement).toBeInTheDocument();

  const subtitleElement = screen.getByText(/Kết hợp các số để đạt được ô/i);
  expect(subtitleElement).toBeInTheDocument();

  const newGameButton = screen.getByText('Game mới');
  expect(newGameButton).toBeInTheDocument();
});
