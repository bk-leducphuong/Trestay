const schema = require('@modules/search/guest.schema');

const base = {
  checkIn: '2099-01-01',
  checkOut: '2099-01-03',
  adults: 2,
};

const validateMap = (query) => schema.searchMapHotels.query.validate({ ...base, ...query });

describe('searchHotels locationSource', () => {
  it('accepts gps/ip and rejects unknown sources', () => {
    const valid = schema.searchHotels.query.validate({
      ...base,
      city: 'Ha Noi',
      locationSource: 'gps',
    });
    const invalid = schema.searchHotels.query.validate({
      ...base,
      city: 'Ha Noi',
      locationSource: 'wifi',
    });

    expect(valid.error).toBeUndefined();
    expect(invalid.error).toBeDefined();
  });
});

describe('searchHotels bedTypes filter', () => {
  it('normalizes comma-separated bed types and rejects unknown values', () => {
    const valid = schema.searchHotels.query.validate({
      ...base,
      city: 'Ha Noi',
      bedTypes: 'King, twin, king',
    });
    const invalid = schema.searchHotels.query.validate({
      ...base,
      city: 'Ha Noi',
      bedTypes: 'king,waterbed',
    });

    expect(valid.error).toBeUndefined();
    expect(valid.value.bedTypes).toEqual(['king', 'twin']);
    expect(invalid.error).toBeDefined();
  });

  it('accepts bedTypes through the map search schema', () => {
    const valid = validateMap({
      north: 11,
      south: 10,
      east: 107,
      west: 106,
      bedTypes: 'king,twin',
    });

    expect(valid.error).toBeUndefined();
    expect(valid.value.bedTypes).toEqual(['king', 'twin']);
  });
});

describe('searchMapHotels schema', () => {
  it('accepts a viewport query', () => {
    const { error } = validateMap({ north: 11, south: 10, east: 107, west: 106 });

    expect(error).toBeUndefined();
  });

  it('accepts a center + radius query without bounds', () => {
    const { error } = validateMap({ latitude: 21.03, longitude: 105.85, radius: 5 });

    expect(error).toBeUndefined();
  });

  it('rejects partial bounds', () => {
    const { error } = validateMap({ north: 11, south: 10, east: 107 });

    expect(error).toBeDefined();
  });

  it('rejects a radius without coordinates', () => {
    const { error } = validateMap({ radius: 5 });

    expect(error).toBeDefined();
  });

  it('rejects a viewport wider than two degrees', () => {
    const { error } = validateMap({ north: 21, south: 10, east: 107, west: 106 });

    expect(error).toBeDefined();
  });
});
