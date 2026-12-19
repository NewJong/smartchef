import React from 'react';
import { act, fireEvent, render } from '@testing-library/react-native';
import TimeDial, { ANY_TIME } from '@/components/TimeDial';

describe('TimeDial', () => {
  it('lets the user choose a time limit', () => {
    const onChange = jest.fn();
    const { getByTestId, getByLabelText } = render(
      <TimeDial value={30} onChange={onChange} />,
    );
    act(() =>
      getByTestId('TimeDial').props.onLayout({
        nativeEvent: { layout: { width: 400 } },
      }),
    );

    fireEvent.press(getByLabelText('Up to 15 minutes'));
    expect(onChange).toHaveBeenLastCalledWith(15);
    fireEvent.press(getByLabelText('Any time'));
    expect(onChange).toHaveBeenLastCalledWith(ANY_TIME);
  });
});
