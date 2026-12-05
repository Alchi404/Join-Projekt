const CONTACT_COLORS = ['#FF7A00', '#9327FF', '#6E52FF', '#FC71FF', '#1FD7C1', '#FF4646'];

export function getRandomColor(): string {
  return CONTACT_COLORS[Math.floor(Math.random() * CONTACT_COLORS.length)];
}
