<script setup lang="ts">
import {
  createBooking,
  fetchReservationBoard,
  fetchReservationCalendar,
  type BookingListItem,
  type ReservationBoard,
} from "~/services/api/bookings";
import { fetchRooms, type Room } from "~/services/api/catalog";
import { MONTH_KEYS, WEEKDAY_KEYS, addMonths } from "~/utils/inventory";
import {
  bookingTone,
  buildReservationTimeline,
  monthQueryRange,
  type BookingTone,
  type CalendarBar,
} from "~/utils/reservation-calendar";
import { bookingGuestLabel } from "~/utils/bookings";
import { connectChatSocket } from "~/services/chatSocket";
import type { Socket } from "socket.io-client";

const auth = useAuthStore();
const { can } = usePermissions();
const boardRequests = useRequestVersion();
const calendarRequests = useRequestVersion();
const boardError = ref("");
const calendarError = ref("");
const router = useRouter();
const { t } = useI18n();

const activeTab = ref("board");

const todayIso = () => new Date().toISOString().slice(0, 10);
const tomorrowIso = () =>
  new Date(Date.now() + 86400000).toISOString().slice(0, 10);

// Board
const boardDate = ref(todayIso());
const board = ref<ReservationBoard | null>(null);
const loadingBoard = ref(false);

// Calendar
const now = new Date();
const year = ref(now.getUTCFullYear());
const month = ref(now.getUTCMonth() + 1);
const rooms = ref<Room[]>([]);
const calendarBookings = ref<BookingListItem[]>([]);
const loadingCalendar = ref(false);

// New booking
const createDialog = ref(false);
const saving = ref(false);
const form = reactive({
  roomId: "",
  checkInDate: todayIso(),
  checkOutDate: tomorrowIso(),
  quantity: 1,
  numberOfGuests: 1,
  guestEmail: "",
  specialRequests: "",
  totalPrice: undefined as number | undefined,
});

const monthLabel = computed(
  () => `${t(MONTH_KEYS[month.value - 1] ?? "inventory.month.1")} ${year.value}`
);
const today = todayIso();
const isCurrentMonth = computed(() => {
  const nowDate = new Date();
  return (
    year.value === nowDate.getUTCFullYear() &&
    month.value === nowDate.getUTCMonth() + 1
  );
});
const calendarTimeline = computed(() =>
  buildReservationTimeline({
    year: year.value,
    month: month.value,
    rooms: rooms.value,
    bookings: calendarBookings.value,
  })
);

// Timeline geometry (px): fixed day width keeps bars aligned while the
// region scrolls horizontally on narrow screens.
const TIMELINE = {
  roomWidth: 196,
  dayWidth: 64,
  laneStep: 38,
  barHeight: 32,
  padding: 6,
};
const BAR_TONE_CLASSES: Record<BookingTone, string> = {
  "checked-in": "border-emerald-400 bg-emerald-50 text-emerald-900",
  confirmed: "border-blue-300 bg-blue-50 text-blue-900",
  pending: "border-amber-300 bg-amber-50 text-amber-900",
  other: "border-slate-300 bg-slate-100 text-slate-700",
};
const barToneClass = (status: string) => BAR_TONE_CLASSES[bookingTone(status)];
const timelineGridStyle = computed(() => ({
  gridTemplateColumns: `${TIMELINE.roomWidth}px repeat(${calendarTimeline.value.days.length}, ${TIMELINE.dayWidth}px)`,
}));
const roomRowStyle = (laneCount: number) => ({
  ...timelineGridStyle.value,
  minHeight: `${Math.max(1, laneCount) * TIMELINE.laneStep + TIMELINE.padding}px`,
});
const barStyle = (bar: CalendarBar<BookingListItem>) => ({
  left: `${bar.startIndex * TIMELINE.dayWidth + 2}px`,
  width: `${bar.span * TIMELINE.dayWidth - 4}px`,
  top: `${TIMELINE.padding + bar.lane * TIMELINE.laneStep}px`,
  height: `${TIMELINE.barHeight}px`,
});
const barTitle = (bar: CalendarBar<BookingListItem>) =>
  `${bar.booking.booking_code} · ${bookingGuestLabel(bar.booking)} · ${bar.booking.check_in_date} → ${bar.booking.check_out_date}`;

const money = (value?: string | number | null, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency }).format(
    Number(value || 0)
  );

const loadBoard = async () => {
  const current = boardRequests.begin();
  board.value = null;
  boardError.value = "";
  loadingBoard.value = false;
  if (!auth.activeHotelId || !can("booking.read")) {
    return;
  }
  loadingBoard.value = true;
  try {
    const result = await fetchReservationBoard(auth.activeHotelId, {
      date: boardDate.value,
    });
    if (current()) board.value = result;
  } catch (error) {
    if (current()) boardError.value = (error as Error).message;
  } finally {
    if (current()) loadingBoard.value = false;
  }
};

const loadCalendar = async () => {
  const current = calendarRequests.begin();
  calendarBookings.value = [];
  calendarError.value = "";
  loadingCalendar.value = false;
  if (!auth.activeHotelId || !can("booking.read")) {
    return;
  }
  loadingCalendar.value = true;
  try {
    const range = monthQueryRange(year.value, month.value);
    const [roomList, calendar] = await Promise.all([
      can("room.read")
        ? fetchRooms(auth.activeHotelId)
        : Promise.resolve([] as Room[]),
      fetchReservationCalendar(auth.activeHotelId, range),
    ]);
    if (!current()) return;
    rooms.value = roomList.filter((room) => room.status === "active");
    calendarBookings.value = calendar.bookings;
  } catch (error) {
    if (current()) calendarError.value = (error as Error).message;
  } finally {
    if (current()) loadingCalendar.value = false;
  }
};

const changeMonth = (delta: number) => {
  const next = addMonths(year.value, month.value, delta);
  year.value = next.year;
  month.value = next.month;
  loadCalendar();
};

const goToday = () => {
  const nowDate = new Date();
  const nextYear = nowDate.getUTCFullYear();
  const nextMonth = nowDate.getUTCMonth() + 1;
  if (nextYear === year.value && nextMonth === month.value) return;
  year.value = nextYear;
  month.value = nextMonth;
  loadCalendar();
};

const openBooking = (booking: BookingListItem) => {
  router.push(`/bookings/${booking.id}`);
};

const openCreate = () => {
  Object.assign(form, {
    roomId: rooms.value[0]?.id ?? "",
    checkInDate: todayIso(),
    checkOutDate: tomorrowIso(),
    quantity: 1,
    numberOfGuests: 1,
    guestEmail: "",
    specialRequests: "",
    totalPrice: undefined,
  });
  createDialog.value = true;
};

const submitCreate = async () => {
  if (!auth.activeHotelId || saving.value || !can("booking.create")) {
    return;
  }
  if (!form.roomId || !form.guestEmail.trim()) {
    ElMessage.warning(t("reservations.fieldsRequired"));
    return;
  }
  if (form.checkOutDate <= form.checkInDate) {
    ElMessage.warning(t("reservations.invalidStay"));
    return;
  }
  saving.value = true;
  try {
    const booking = await createBooking({
      roomId: form.roomId,
      checkInDate: form.checkInDate,
      checkOutDate: form.checkOutDate,
      quantity: form.quantity,
      numberOfGuests: form.numberOfGuests,
      guestEmail: form.guestEmail.trim(),
      specialRequests: form.specialRequests || undefined,
      totalPrice: form.totalPrice ?? undefined,
    });
    ElMessage.success(t("reservations.created"));
    createDialog.value = false;
    saving.value = false;
    router.push(`/bookings/${booking.id}`);
  } catch (error) {
    ElMessage.error((error as Error).message);
  } finally {
    saving.value = false;
  }
};

watch(
  [() => auth.activeHotelId, () => can("booking.read")],
  () => {
    createDialog.value = false;
    rooms.value = [];
    loadBoard();
    loadCalendar();
  },
  { immediate: true }
);

useEditorGuard(
  "reservation-create",
  computed(() => createDialog.value),
  saving
);
watch(boardDate, loadBoard);
watch(activeTab, (tab) => {
  if (tab === "calendar" && calendarBookings.value.length === 0) {
    loadCalendar();
  }
});

let reservationSocket: Socket | null = null;

function handleBookingRealtime(payload: { hotelId?: string | number }) {
  if (
    !payload?.hotelId ||
    String(payload.hotelId) !== String(auth.activeHotelId)
  ) {
    return;
  }
  void loadBoard();
  if (activeTab.value === "calendar") void loadCalendar();
}

async function connectReservationRealtime() {
  reservationSocket = await connectChatSocket();
  if (!reservationSocket) return;
  reservationSocket.on("booking:new", handleBookingRealtime);
}

onMounted(connectReservationRealtime);

onBeforeUnmount(() => {
  if (!reservationSocket) return;
  reservationSocket.off("booking:new", handleBookingRealtime);
  reservationSocket = null;
});
</script>

<template>
  <section class="space-y-6">
    <UiPageHeader
      :title="$t('reservations.title')"
      :subtitle="auth.activeHotel?.name || $t('common.noHotelSelected')"
      ><template #actions
        ><Can permission="booking.create">
          <el-button
            type="primary"
            :disabled="!auth.activeHotelId"
            @click="openCreate"
          >
            {{ $t("reservations.newBooking") }}
          </el-button>
        </Can></template
      ></UiPageHeader
    >

    <UiEmptyState
      v-if="!can('booking.read')"
      :title="$t('editor.forbidden')"
    /><el-empty
      v-else-if="!auth.activeHotelId"
      :description="$t('reservations.noHotel')"
    />

    <template v-else>
      <UiSegmentedControl
        v-model="activeTab"
        :label="$t('reservations.title')"
        :options="[
          { value: 'board', label: $t('reservations.board') },
          { value: 'calendar', label: $t('reservations.calendar') },
        ]"
      />
      <div class="space-y-6">
        <section v-if="activeTab === 'board'" class="space-y-4">
          <el-alert
            v-if="boardError"
            :title="boardError"
            type="error"
            :closable="false"
            show-icon
          />
          <div class="mb-4 flex flex-wrap items-center gap-3">
            <el-date-picker
              v-model="boardDate"
              type="date"
              value-format="YYYY-MM-DD"
              :aria-label="$t('reservations.date')"
              :placeholder="$t('reservations.date')"
            />
            <el-button :loading="loadingBoard" @click="loadBoard">{{
              $t("common.refresh")
            }}</el-button>
          </div>

          <div
            v-if="!boardError"
            v-loading="loadingBoard"
            class="grid grid-cols-1 gap-4 lg:grid-cols-3"
          >
            <UiSectionCard
              v-for="column in [
                {
                  key: 'arrivals',
                  label: $t('reservations.arrivals'),
                  rows: board?.arrivals ?? [],
                },
                {
                  key: 'departures',
                  label: $t('reservations.departures'),
                  rows: board?.departures ?? [],
                },
                {
                  key: 'inHouse',
                  label: $t('reservations.inHouse'),
                  rows: board?.inHouse ?? [],
                },
              ]"
              :key="column.key"
            >
              <template #header>
                <span class="font-medium"
                  >{{ column.label }} ({{ column.rows.length }})</span
                >
              </template>
              <el-empty
                v-if="column.rows.length === 0"
                :description="$t('reservations.empty')"
                :image-size="50"
              />
              <ul v-else class="divide-y divide-slate-100">
                <li v-for="row in column.rows" :key="row.id" class="py-3">
                  <div class="flex items-center justify-between gap-2">
                    <span class="truncate text-sm font-medium text-ink"
                      ><NuxtLink :to="`/bookings/${row.id}`">{{
                        bookingGuestLabel(row)
                      }}</NuxtLink></span
                    >
                    <BookingStatusTag :status="row.status" />
                  </div>
                  <p class="text-xs text-muted">
                    {{ row.booking_code }} · {{ row.check_in_date }} →
                    {{ row.check_out_date }} ·
                    {{ money(row.total_price, row.currency) }}
                  </p>
                </li>
              </ul>
            </UiSectionCard>
          </div>
        </section>

        <UiSectionCard v-else :title="$t('reservations.calendar')"
          ><el-alert
            v-if="calendarError"
            :title="calendarError"
            type="error"
            :closable="false"
            show-icon
          />
          <p v-if="!can('room.read')" class="text-sm text-muted">
            {{ $t("reservations.roomPermission") }}
          </p>
          <div
            class="mb-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2"
          >
            <div class="flex flex-wrap items-center gap-2">
              <el-button
                size="small"
                :aria-label="$t('calendar.previous')"
                @click="changeMonth(-1)"
                >←</el-button
              >
              <span class="w-40 text-center font-medium">{{ monthLabel }}</span>
              <el-button
                size="small"
                :aria-label="$t('calendar.next')"
                @click="changeMonth(1)"
                >→</el-button
              >
              <el-button v-if="!isCurrentMonth" size="small" @click="goToday">{{
                $t("calendar.today")
              }}</el-button>
            </div>
            <ul
              class="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted"
            >
              <li class="flex items-center gap-2">
                <span
                  class="inline-block h-3 w-6 rounded border border-emerald-400 bg-emerald-50"
                  aria-hidden="true"
                />
                {{ $t("bookings.status.checked_in") }}
              </li>
              <li class="flex items-center gap-2">
                <span
                  class="inline-block h-3 w-6 rounded border border-blue-300 bg-blue-50"
                  aria-hidden="true"
                />
                {{ $t("bookings.status.confirmed") }}
              </li>
              <li class="flex items-center gap-2">
                <span
                  class="inline-block h-3 w-6 rounded border border-amber-300 bg-amber-50"
                  aria-hidden="true"
                />
                {{ $t("reservations.pendingStatuses") }}
              </li>
              <li class="flex items-center gap-2">
                <span
                  class="inline-block h-3 w-6 rounded border border-slate-300 bg-slate-100"
                  aria-hidden="true"
                />
                {{ $t("reservations.otherStatuses") }}
              </li>
            </ul>
          </div>
          <p class="mb-3 text-sm text-muted">
            {{ $t("reservations.calendarHint") }}
          </p>

          <div
            v-if="!calendarError"
            v-loading="loadingCalendar"
            class="tn-table-region"
            role="region"
            :aria-label="$t('reservations.calendar')"
            tabindex="0"
          >
            <div
              class="min-w-max overflow-hidden rounded-xl border border-slate-200"
            >
              <div
                class="grid border-b border-slate-200 bg-soft text-xs font-medium text-muted"
                :style="timelineGridStyle"
              >
                <div
                  class="sticky left-0 z-20 border-r border-slate-200 bg-soft px-3 py-2.5"
                >
                  {{ $t("reservations.room") }}
                </div>
                <div
                  v-for="day in calendarTimeline.days"
                  :key="day.date"
                  class="border-l border-slate-200 px-1 py-2 text-center"
                  :class="day.date === today ? 'bg-blue-50 text-brand' : ''"
                >
                  <div class="text-[11px] uppercase tracking-wide">
                    {{
                      $t(WEEKDAY_KEYS[day.weekday] ?? "inventory.weekday.mon")
                    }}
                  </div>
                  <div class="text-base font-semibold">{{ day.day }}</div>
                </div>
              </div>

              <div
                class="grid border-b border-slate-200 bg-white"
                :style="timelineGridStyle"
              >
                <div
                  class="sticky left-0 z-20 flex items-center border-r border-slate-200 bg-white px-3 py-2 text-xs font-medium text-muted"
                >
                  {{ $t("reservations.occupancy") }}
                </div>
                <div
                  v-for="occ in calendarTimeline.occupancy"
                  :key="occ.date"
                  class="border-l border-slate-200 px-1 py-2 text-center"
                  :class="occ.date === today ? 'bg-soft' : ''"
                  :title="`${occ.date} · ${occ.bookedUnits}/${occ.totalUnits}`"
                >
                  <div
                    class="text-xs font-medium"
                    :class="
                      occ.totalUnits > 0 && occ.bookedUnits >= occ.totalUnits
                        ? 'text-rose-600'
                        : 'text-muted'
                    "
                  >
                    {{ occ.bookedUnits }}/{{ occ.totalUnits }}
                  </div>
                  <div
                    class="mx-auto mt-1.5 h-1.5 w-10 overflow-hidden rounded-full bg-slate-100"
                    aria-hidden="true"
                  >
                    <div
                      class="h-full rounded-full"
                      :class="
                        occ.totalUnits > 0 && occ.bookedUnits >= occ.totalUnits
                          ? 'bg-rose-500'
                          : 'bg-action'
                      "
                      :style="{ width: `${Math.round(occ.ratio * 100)}%` }"
                    />
                  </div>
                </div>
              </div>

              <el-empty
                v-if="!calendarTimeline.rows.length && !loadingCalendar"
                :description="$t('reservations.empty')"
                :image-size="50"
              />

              <div
                v-for="row in calendarTimeline.rows"
                :key="row.room.id"
                class="relative grid border-b border-slate-200 last:border-b-0"
                :style="roomRowStyle(row.laneCount)"
              >
                <div
                  class="sticky left-0 z-20 flex flex-col justify-center border-r border-slate-200 bg-white px-3 py-1.5"
                >
                  <span
                    class="truncate text-sm font-medium text-ink"
                    :title="row.room.room_name ?? undefined"
                    >{{ row.room.room_name ?? "—" }}</span
                  >
                  <span class="text-xs text-muted">{{
                    $t("reservations.roomAllotment", {
                      count: row.allotment,
                    })
                  }}</span>
                </div>
                <div
                  v-for="day in calendarTimeline.days"
                  :key="`${row.room.id}-${day.date}`"
                  class="border-l border-slate-200"
                  :class="
                    day.date === today
                      ? 'bg-soft'
                      : day.isWeekend
                        ? 'bg-slate-50'
                        : 'bg-white'
                  "
                />
                <div
                  class="pointer-events-none absolute inset-y-0 right-0"
                  :style="{ left: `${TIMELINE.roomWidth}px` }"
                >
                  <button
                    v-for="bar in row.bars"
                    :key="bar.booking.id"
                    type="button"
                    class="pointer-events-auto absolute flex items-center gap-1 overflow-hidden rounded-lg border px-1.5 text-left text-xs font-medium leading-none shadow-sm transition-shadow hover:shadow-md"
                    :class="barToneClass(bar.booking.status)"
                    :style="barStyle(bar)"
                    :title="barTitle(bar)"
                    :aria-label="barTitle(bar)"
                    @click="openBooking(bar.booking)"
                  >
                    <span class="truncate">{{
                      bookingGuestLabel(bar.booking)
                    }}</span>
                    <span
                      v-if="(bar.booking.quantity ?? 1) > 1"
                      class="shrink-0 text-[10px] opacity-70"
                      >×{{ bar.booking.quantity }}</span
                    >
                  </button>
                </div>
              </div>
            </div>
          </div>
        </UiSectionCard>
      </div>
    </template>

    <el-dialog
      v-model="createDialog"
      :title="$t('reservations.newBooking')"
      width="560px"
    >
      <el-form label-position="top" :disabled="saving">
        <el-form-item :label="$t('reservations.room')">
          <el-select v-model="form.roomId" class="w-full">
            <el-option
              v-for="room in rooms"
              :key="room.id"
              :label="room.room_name"
              :value="room.id"
            />
          </el-select>
        </el-form-item>
        <div class="grid gap-3 sm:grid-cols-2">
          <el-form-item :label="$t('reservations.checkIn')">
            <el-date-picker
              v-model="form.checkInDate"
              type="date"
              value-format="YYYY-MM-DD"
              class="w-full"
            />
          </el-form-item>
          <el-form-item :label="$t('reservations.checkOut')">
            <el-date-picker
              v-model="form.checkOutDate"
              type="date"
              value-format="YYYY-MM-DD"
              class="w-full"
            />
          </el-form-item>
          <el-form-item :label="$t('reservations.roomsCount')">
            <el-input-number v-model="form.quantity" :min="1" class="w-full" />
          </el-form-item>
          <el-form-item :label="$t('common.guests')">
            <el-input-number
              v-model="form.numberOfGuests"
              :min="1"
              class="w-full"
            />
          </el-form-item>
        </div>
        <el-form-item :label="$t('reservations.guestEmail')">
          <el-input
            v-model="form.guestEmail"
            type="email"
            placeholder="guest@example.com"
          />
        </el-form-item>
        <el-form-item :label="$t('reservations.specialRequests')">
          <el-input v-model="form.specialRequests" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item :label="$t('reservations.totalPrice')">
          <el-input-number
            v-model="form.totalPrice"
            :min="0"
            :controls="false"
            class="w-full"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createDialog = false">{{
          $t("common.cancel")
        }}</el-button>
        <el-button type="primary" :loading="saving" @click="submitCreate">{{
          $t("common.save")
        }}</el-button>
      </template>
    </el-dialog>
  </section>
</template>
