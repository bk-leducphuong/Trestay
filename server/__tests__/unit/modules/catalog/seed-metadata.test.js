const { AMENITY_CODES } = require('@modules/catalog/amenity.constants');
const { AMENITY_METADATA, getAmenityMetadata } = require('@modules/catalog/amenity.metadata');
const {
  ROOM_TYPES,
  BED_TYPES,
  BED_TYPES_BY_ROOM_TYPE,
} = require('@modules/catalog/room.constants');

describe('catalog seed metadata', () => {
  it('provides icon and description metadata for every amenity code', () => {
    expect(Object.keys(AMENITY_METADATA).sort()).toEqual([...AMENITY_CODES].sort());

    for (const code of AMENITY_CODES) {
      const metadata = getAmenityMetadata(code);
      expect(metadata.icon).toBeTruthy();
      expect(metadata.description).toBeTruthy();
    }
  });

  it('has a valid default bed type list for every room type', () => {
    for (const roomType of ROOM_TYPES) {
      const options = BED_TYPES_BY_ROOM_TYPE[roomType];
      expect(Array.isArray(options)).toBe(true);
      expect(options.length).toBeGreaterThan(0);
      for (const bedType of options) {
        expect(BED_TYPES).toContain(bedType);
      }
    }
  });
});
