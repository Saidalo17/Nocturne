export const BOOK_EVENT = "nocturne:book";

/** Прокручивает к форме брони и передаёт ей, что именно хотят забронировать. */
export function requestBooking(note: string): void {
  window.dispatchEvent(new CustomEvent<string>(BOOK_EVENT, { detail: note }));
  document.getElementById("booking")?.scrollIntoView();
}
