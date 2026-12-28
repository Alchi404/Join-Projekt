/** A contact from the database. */
export interface Contact {
  id?: number;
  name: string;
  email: string;
  phone: string;
  color?: string;
}

/** Data for the add and edit contact dialog. */
export interface ContactDialogData {
  heading: string;
  text?: string;
  contact?: Contact | null;
}
