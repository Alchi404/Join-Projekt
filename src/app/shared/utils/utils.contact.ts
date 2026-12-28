/** Colors for the contact avatars. */
const CONTACT_COLORS = [
  '#FF7A00',
  '#FF5EB3',
  '#6E52FF',
  '#9327FF',
  '#00BEE8',
  '#1FD7C1',
  '#FF745E',
  '#FFA35E',
  '#FC71FF',
  '#FFC701',
  '#0038FF',
  '#C3FF2B',
  '#FFE62B',
  '#FF4646',
  '#FFBB2B',
];


/**
 * Returns a color from the list, starting again after the last one.
 *
 * @param index - Usually the number of contacts.
 * @returns A hex color.
 */
export function getColorByIndex(index: number): string {
  return CONTACT_COLORS[index % CONTACT_COLORS.length];
}


/**
 * Returns the first letters of the first and last name.
 *
 * @param name - The full name.
 * @returns The initials in upper case.
 */
export function getInitials(name: string): string {
  const parts = name.split(' ');
  const first = parts[0][0];
  const last = parts[parts.length - 1][0];
  return (first + last).toUpperCase();
}
