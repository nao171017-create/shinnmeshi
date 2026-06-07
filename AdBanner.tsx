export type Shop = {
  id: string;
  name: string;
  area: string;
  category: string;
  tags: string[];
  description: string;
  googleMapUrl: string;
  imageUrl?: string;
  weight: number;
  isActive: boolean;
};

export type Ad = {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  position: string;
  isActive: boolean;
};

export type FilterOption = {
  value: string;
  label: string;
};
