import reducer, { addItem, selectTotalQuantity } from '../../store/cartSlice';

const item = { id: 1, title: 'Landing Page Template', price: 18, quantity: 2 };

describe('Cart reducer', () => {
  it('adds a product and preserves the previous state', () => {
    const previous = reducer(undefined, { type: 'init' });
    const updated = reducer(previous, addItem(item));
    expect(updated.items).toEqual([item]);
    expect(previous.items).toEqual([]);
  });

  it('merges repeat additions into one row', () => {
    const previous = reducer(undefined, addItem(item));
    const updated = reducer(previous, addItem(item));
    expect(updated.items).toHaveLength(1);
    expect(selectTotalQuantity({ cart: updated })).toBe(4);
  });
});
