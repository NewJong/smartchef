import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import DishCard from '@/components/dishes/DishCard';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';
import { makeDish } from './makeDish';

jest.mock('@/hooks/useAuth', () => ({ useAuth: jest.fn() }));
jest.mock('@/hooks/useFavorites', () => ({ useFavorites: jest.fn() }));

const item = makeDish({ name: 'Test Dish', calories: 3, preparation_time: 75 });

describe('DishCard', () => {
  const onPress = jest.fn();
  const onLongPress = jest.fn();
  const toggleFavorite = jest.fn();

  const renderCard = () =>
    render(
      <DishCard item={item} onPress={onPress} onLongPress={onLongPress} />,
    );

  beforeEach(() => {
    jest.clearAllMocks();
    (useAuth as jest.Mock).mockReturnValue({ user: null });
    (useFavorites as jest.Mock).mockReturnValue({
      isFavorite: () => false,
      toggleFavorite,
    });
  });

  it('shows the photo, name, time and calories', () => {
    const { getByTestId, getByText } = renderCard();
    expect(getByTestId('DishCardImage').props.source.uri).toBe(
      `data:image/jpeg;base64,${item.dish.image}`,
    );
    expect(getByText('Test Dish')).toBeTruthy();
    expect(getByText('1 h 15 min')).toBeTruthy();
    expect(getByText('3 kcal')).toBeTruthy();
  });

  it('opens on press and reports a long press', () => {
    const { getByTestId } = renderCard();
    const touchable = getByTestId('DishCardTouchable');
    fireEvent.press(touchable);
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent(touchable, 'longPress');
    expect(onLongPress).toHaveBeenCalledTimes(1);
  });

  it('shows the favorite button only to logged in users', () => {
    const { queryByLabelText, rerender, getByLabelText } = renderCard();
    expect(queryByLabelText('Add to favorites')).toBeNull();

    (useAuth as jest.Mock).mockReturnValue({ user: { id: 7 } });
    rerender(<DishCard item={item} onPress={onPress} />);
    fireEvent.press(getByLabelText('Add to favorites'));
    expect(toggleFavorite).toHaveBeenCalledWith(item);
    expect(onPress).not.toHaveBeenCalled();
  });
});
