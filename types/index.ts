export type TripType = "relax" | "aventura" | "cultura" | "comida" | "naturaleza";

export type PlaceCategory =
  | "monumento"
  | "museo"
  | "restaurante"
  | "parque"
  | "playa"
  | "mirador";

export type Place = {
  id: string;
  name: string;
  category: PlaceCategory;
  image: string;
  rating: number;
  duration: string;
  city: string;
  description: string;
};

export type ItineraryItem = {
  id: string;
  place: Place;
  time: string;
  visited: boolean;
};

export type ItineraryDay = {
  day: number;
  date: string;
  items: ItineraryItem[];
};

export type Trip = {
  id: string;
  name: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  type: TripType;
  image: string;
  savedPlaces: Place[];
  itinerary: ItineraryDay[];
  notes: string;
};
