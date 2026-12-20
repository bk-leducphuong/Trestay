const ROOM_TYPES = ['single', 'double', 'twin', 'suite', 'deluxe', 'family', 'studio'];

const ROOM_STATUSES = ['active', 'inactive', 'maintenance'];

const { BED_TYPES } = require('../../shared/room');

const BED_TYPES_BY_ROOM_TYPE = {
  single: ['single'],
  double: ['double', 'queen'],
  twin: ['twin', 'bunk'],
  suite: ['king', 'super_king', 'queen'],
  deluxe: ['king', 'queen'],
  family: ['double', 'queen', 'bunk', 'sofa_bed'],
  studio: ['double', 'queen', 'sofa_bed', 'murphy'],
};

module.exports = {
  BED_TYPES,
  BED_TYPES_BY_ROOM_TYPE,
  ROOM_TYPES,
  ROOM_STATUSES,
};
