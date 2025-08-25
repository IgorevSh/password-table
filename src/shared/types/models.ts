export interface Tags {
  text: string;
}

export interface User {
  uid:string;
  name: string;
  url?: string;
  login: string;
  password: string;
  tags: Tags[];
  comments?: string;
  created_at: string;
  is_selected?: boolean;
}
export interface Filters {
  search: string;
  tags: Tags[];
  date_from: string;
  date_to: string;
  show_selected: boolean;
}
export type DateModel = { from: string; to: string } | null;
