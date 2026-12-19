import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';

const categories = [
  { key: 'lunch', label: 'Lunch', count: 4 },
  { key: 'dessert', label: 'Dessert', count: 2 },
];

describe('CategorySelectorButtons', () => {
  const onSelect = jest.fn();

  const renderButtons = (selected?: string) =>
    render(
      <CategorySelectorButtons
        categories={categories}
        selected={selected}
        onSelect={onSelect}
      />,
    );

  beforeEach(() => onSelect.mockClear());

  it('puts "All" before the categories', () => {
    const { getAllByRole } = renderButtons();
    const labels = getAllByRole('radio').map(
      button => button.findByType('Text' as never).props.children,
    );
    expect(labels).toEqual(['All', 'Lunch', 'Dessert']);
  });

  it('marks only the selected category', () => {
    const { getByRole } = renderButtons('lunch');
    expect(getByRole('radio', { name: 'Lunch', checked: true })).toBeTruthy();
    expect(getByRole('radio', { name: 'All', checked: false })).toBeTruthy();
  });

  it('selects a category and clears it with "All"', () => {
    const { getByText } = renderButtons('lunch');
    fireEvent.press(getByText('Dessert'));
    expect(onSelect).toHaveBeenLastCalledWith('dessert');
    fireEvent.press(getByText('All'));
    expect(onSelect).toHaveBeenLastCalledWith(undefined);
  });
});
