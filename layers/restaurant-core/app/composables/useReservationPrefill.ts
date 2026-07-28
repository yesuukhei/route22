import type { Occasion, SeatingPreference } from "../types/reservation";

export interface ReservationPrefill {
  seating?: SeatingPreference;
  occasion?: Occasion;
}

const prefill = ref<ReservationPrefill>({});

export function useReservationPrefill() {
  function setPrefill(next: ReservationPrefill) {
    prefill.value = { ...prefill.value, ...next };
  }

  function clearPrefill() {
    prefill.value = {};
  }

  function goToReservation(next?: ReservationPrefill) {
    if (next) setPrefill(next);
    if (!import.meta.client) return;

    const route = useRoute();
    const router = useRouter();
    const localePath = useLocalePath();
    const homePath = localePath("/");

    // From other pages (e.g. /menu, /mn/menu), land on localized home reservation.
    if (route.path !== homePath) {
      void router.push({ path: homePath, hash: "#reservation" });
      return;
    }

    const { scrollTo } = useSmoothScroll();
    scrollTo("#reservation");
  }

  return {
    prefill: readonly(prefill),
    setPrefill,
    clearPrefill,
    goToReservation,
  };
}
