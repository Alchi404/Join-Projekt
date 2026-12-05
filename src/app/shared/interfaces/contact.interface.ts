export interface Contact {
  id?: number;
  name: string;
  email: string;
  phone: string;
  color?: string;
}

export interface ContactDialogData {
  heading: string;
  text?: string;
  contact?: Contact | null
}
