<script setup>
  import { computed } from 'vue';
  import {
    Accessibility,
    ArrowUpDown,
    Baby,
    Bath,
    BedDouble,
    Bell,
    BellRing,
    Briefcase,
    Building,
    Building2,
    Car,
    CigaretteOff,
    Clock,
    Coffee,
    ConciergeBell,
    CookingPot,
    CupSoda,
    DoorOpen,
    Dumbbell,
    Flame,
    Flower,
    Footprints,
    Lock,
    Luggage,
    Map,
    Martini,
    Microwave,
    Monitor,
    Moon,
    PawPrint,
    Plane,
    Refrigerator,
    Shirt,
    ShowerHead,
    Snowflake,
    Sparkles,
    SprayCan,
    Sun,
    Trees,
    Tv,
    Umbrella,
    Users,
    Utensils,
    VolumeX,
    WashingMachine,
    Waves,
    Wifi,
    Wind,
    Wine,
  } from 'lucide-vue-next';

  const props = defineProps({
    icon: { type: String, default: '' },
    code: { type: String, default: '' },
    size: { type: [Number, String], default: 14 },
  });

  // Keys match server/modules/catalog/amenity.metadata.js icon identifiers.
  const ICONS_BY_KEY = {
    wifi: Wifi,
    waves: Waves,
    dumbbell: Dumbbell,
    flower: Flower,
    car: Car,
    plane: Plane,
    utensils: Utensils,
    'bell-concierge': ConciergeBell,
    'martini-glass': Martini,
    snowflake: Snowflake,
    flame: Flame,
    tv: Tv,
    lock: Lock,
    wine: Wine,
    building: Building,
    'building-2': Building2,
    bath: Bath,
    'shower-head': ShowerHead,
    wind: Wind,
    'cooking-pot': CookingPot,
    'washing-machine': WashingMachine,
    'arrow-up-down': ArrowUpDown,
    bell: Bell,
    shirt: Shirt,
    briefcase: Briefcase,
    users: Users,
    'paw-print': PawPrint,
    'cigarette-off': CigaretteOff,
    accessibility: Accessibility,
    clock: Clock,
    luggage: Luggage,
    map: Map,
    trees: Trees,
    sun: Sun,
    umbrella: Umbrella,
    'bell-ring': BellRing,
    coffee: Coffee,
    sparkles: Sparkles,
    monitor: Monitor,
    'cup-soda': CupSoda,
    microwave: Microwave,
    refrigerator: Refrigerator,
    footprints: Footprints,
    'spray-can': SprayCan,
    moon: Moon,
    'volume-x': VolumeX,
    'door-open': DoorOpen,
    'bed-double': BedDouble,
    baby: Baby,
  };

  const iconComponent = computed(
    () => ICONS_BY_KEY[String(props.icon || '').toLowerCase()] || Sparkles
  );
</script>

<template>
  <component
    :is="iconComponent"
    class="amenity-icon"
    :size="size"
    :stroke-width="1.8"
    aria-hidden="true"
    focusable="false"
  />
</template>
