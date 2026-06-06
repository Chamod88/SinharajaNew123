const createReservation = ({ name, date, guests }) => ({
  id: 1,
  name,
  date,
  guests,
});

describe('reservations', () => {
  it('creates a reservation with the required fields', () => {
    const reservation = createReservation({
      name: 'Alice',
      date: '2025-07-01',
      guests: 4,
    });

    expect(reservation).toEqual({
      id: 1,
      name: 'Alice',
      date: '2025-07-01',
      guests: 4,
    });
  });
});
