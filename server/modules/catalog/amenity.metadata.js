/**
 * Display metadata for seeded amenity catalog rows.
 *
 * Icon values are stable kebab-case identifiers that UI layers can map to
 * icon sets; descriptions are short guest-facing sentences. Keeping the data
 * here lets both the seeder and the backfill migration stay in sync.
 */
const AMENITY_METADATA = {
  FREE_WIFI: {
    icon: 'wifi',
    description: 'Free wireless internet access throughout the property.',
  },
  PAID_WIFI: {
    icon: 'wifi',
    description: 'Wireless internet access available for an additional fee.',
  },
  POOL: {
    icon: 'waves',
    description: 'Outdoor or indoor swimming pool on site.',
  },
  FITNESS_CENTER: {
    icon: 'dumbbell',
    description: 'On-site gym with exercise equipment for guests.',
  },
  SPA: {
    icon: 'flower',
    description: 'Spa and wellness treatments available at the property.',
  },
  PARKING: {
    icon: 'car',
    description: 'On-site or nearby parking available for guests.',
  },
  AIRPORT_SHUTTLE: {
    icon: 'plane',
    description: 'Airport transfer service available to and from the property.',
  },
  RESTAURANT: {
    icon: 'utensils',
    description: 'On-site restaurant serving meals to guests.',
  },
  ROOM_SERVICE: {
    icon: 'bell-concierge',
    description: 'Food and drinks delivered to your room.',
  },
  BAR: {
    icon: 'martini-glass',
    description: 'On-site bar serving drinks and cocktails.',
  },
  AIR_CONDITIONING: {
    icon: 'snowflake',
    description: 'Air conditioning in the room.',
  },
  HEATING: {
    icon: 'flame',
    description: 'Heating available in the room.',
  },
  TV: {
    icon: 'tv',
    description: 'Flat-screen television with satellite or cable channels.',
  },
  SAFE: {
    icon: 'lock',
    description: 'In-room safe for valuables.',
  },
  MINIBAR: {
    icon: 'wine',
    description: 'In-room minibar stocked with drinks and snacks.',
  },
  BALCONY: {
    icon: 'building',
    description: 'Private balcony attached to the room.',
  },
  OCEAN_VIEW: {
    icon: 'waves',
    description: 'Room with a view of the ocean.',
  },
  CITY_VIEW: {
    icon: 'building-2',
    description: 'Room with a view of the city.',
  },
  BATHTUB: {
    icon: 'bath',
    description: 'Private bathroom with a bathtub.',
  },
  SHOWER: {
    icon: 'shower-head',
    description: 'Private bathroom with a shower.',
  },
  HAIR_DRYER: {
    icon: 'wind',
    description: 'Hair dryer provided in the room.',
  },
  KITCHEN: {
    icon: 'cooking-pot',
    description: 'Full kitchen with cooking facilities.',
  },
  KITCHENETTE: {
    icon: 'cooking-pot',
    description: 'Compact kitchenette with basic cooking facilities.',
  },
  WASHING_MACHINE: {
    icon: 'washing-machine',
    description: 'Washing machine available in the room or property.',
  },
  DRYER: {
    icon: 'wind',
    description: 'Clothes dryer available for guest use.',
  },
  ELEVATOR: {
    icon: 'arrow-up-down',
    description: 'Elevator access within the property.',
  },
  CONCIERGE: {
    icon: 'bell',
    description: 'Concierge service to help with bookings and requests.',
  },
  LAUNDRY_SERVICE: {
    icon: 'shirt',
    description: 'Laundry and dry-cleaning service available.',
  },
  BUSINESS_CENTER: {
    icon: 'briefcase',
    description: 'Business center with printing and workspace facilities.',
  },
  MEETING_ROOMS: {
    icon: 'users',
    description: 'Meeting and conference rooms available on site.',
  },
  PET_FRIENDLY: {
    icon: 'paw-print',
    description: 'Pets are welcome at this property.',
  },
  NON_SMOKING: {
    icon: 'cigarette-off',
    description: 'Non-smoking rooms and common areas.',
  },
  WHEELCHAIR_ACCESSIBLE: {
    icon: 'accessibility',
    description: 'Wheelchair-accessible facilities and entrances.',
  },
  '24H_RECEPTION': {
    icon: 'clock',
    description: 'Reception desk staffed 24 hours a day.',
  },
  LUGGAGE_STORAGE: {
    icon: 'luggage',
    description: 'Luggage storage available before check-in or after check-out.',
  },
  TOUR_DESK: {
    icon: 'map',
    description: 'Tour desk can help arrange local activities and excursions.',
  },
  GARDEN: {
    icon: 'trees',
    description: 'Garden area available for guests to enjoy.',
  },
  TERRACE: {
    icon: 'sun',
    description: 'Terrace or sun deck available for guests.',
  },
  BEACH_ACCESS: {
    icon: 'umbrella',
    description: 'Direct access to the beach.',
  },
  ROOM_SERVICE_24H: {
    icon: 'bell-ring',
    description: '24-hour room service for food and drinks.',
  },
  BREAKFAST_INCLUDED: {
    icon: 'coffee',
    description: 'Breakfast is included in the stay.',
  },
  HALF_BOARD: {
    icon: 'utensils',
    description: 'Half-board meal plan including breakfast and one other meal.',
  },
  FULL_BOARD: {
    icon: 'utensils',
    description: 'Full-board meal plan including breakfast, lunch and dinner.',
  },
  ALL_INCLUSIVE: {
    icon: 'sparkles',
    description: 'All-inclusive meal and drinks package.',
  },
  DESK: {
    icon: 'monitor',
    description: 'Work desk in the room.',
  },
  IRON: {
    icon: 'shirt',
    description: 'Iron and ironing board available in the room.',
  },
  COFFEE_MACHINE: {
    icon: 'coffee',
    description: 'Coffee machine with complimentary capsules or pods.',
  },
  KETTLE: {
    icon: 'cup-soda',
    description: 'Electric kettle for tea and coffee in the room.',
  },
  MICROWAVE: {
    icon: 'microwave',
    description: 'Microwave available in the room.',
  },
  REFRIGERATOR: {
    icon: 'refrigerator',
    description: 'Refrigerator available in the room.',
  },
  BATHROBE: {
    icon: 'shirt',
    description: 'Bathrobes provided for guests.',
  },
  SLIPPERS: {
    icon: 'footprints',
    description: 'Slippers provided for guests.',
  },
  TOILETRIES: {
    icon: 'spray-can',
    description: 'Complimentary toiletries provided in the bathroom.',
  },
  BLACKOUT_CURTAINS: {
    icon: 'moon',
    description: 'Blackout curtains for a darker sleeping environment.',
  },
  SOUNDPROOF: {
    icon: 'volume-x',
    description: 'Soundproof rooms reduce outside noise.',
  },
  CONNECTING_ROOMS: {
    icon: 'door-open',
    description: 'Connecting rooms available for larger groups or families.',
  },
  EXTRA_BED: {
    icon: 'bed-double',
    description: 'Extra bed available on request.',
  },
  COT_AVAILABLE: {
    icon: 'baby',
    description: 'Baby cot available on request.',
  },
};

/**
 * Return the known amenity icon and description, falling back to metadata derived from the code
 * and name.
 */
function getAmenityMetadata(code, name = code) {
  const known = AMENITY_METADATA[code];
  if (known) return known;

  return {
    icon: String(code || '').toLowerCase(),
    description: `${name} is available at this property.`,
  };
}

module.exports = {
  AMENITY_METADATA,
  getAmenityMetadata,
};
