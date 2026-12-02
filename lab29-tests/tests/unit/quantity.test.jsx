import React, { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuantitySelector from '../../components/QuantitySelector/QuantitySelector';

function QuantityExample() {
  const [value, setValue] = useState(1);
  return <QuantitySelector value={value} onChange={setValue} />;
}

describe('QuantitySelector', () => {
  it('can decrease to 1 and never goes below 1', async () => {
    const user = userEvent.setup();
    render(<QuantityExample />);
    const decrement = screen.getByRole('button', { name: 'Decrease quantity' });
    const value = screen.getByRole('textbox', { name: 'Selected quantity' });
    expect(value).toHaveValue('1');
    expect(decrement).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Increase quantity' }));
    expect(value).toHaveValue('2');
    await user.click(decrement);
    await user.click(decrement);
    expect(value).toHaveValue('1');
    expect(decrement).toBeDisabled();
  });
});
