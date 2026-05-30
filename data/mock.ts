import type { Place, Trip } from "@/types";

export const popularDestinations = [
  {
    city: "Lisboa",
    country: "Portugal",
    image: "https://images.unsplash.com/photo-1501927023255-9063be98970c?auto=format&fit=crop&w=900&q=80",
    meta: "Miradores, tranvias y costa atlantica"
  },
  {
    city: "Kioto",
    country: "Japon",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
    meta: "Templos, jardines y barrios historicos"
  },
  {
    city: "Reykjavik",
    country: "Islandia",
    image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=80",
    meta: "Naturaleza, rutas y auroras"
  }
];

export const mockPlaces: Place[] = [
  {
    id: "place-1",
    name: "Mirador de Santa Lucia",
    category: "mirador",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80",
    rating: 4.8,
    duration: "45 min",
    city: "Lisboa",
    description: "Vistas abiertas al casco historico y al rio."
  },
  {
    id: "place-2",
    name: "Museo Nacional del Azulejo",
    category: "museo",
    image: "https://images.unsplash.com/photo-1565031491910-e57fac031c41?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    duration: "2 h",
    city: "Lisboa",
    description: "Coleccion imprescindible para entender el diseno portugues."
  },
  {
    id: "place-3",
    name: "Time Out Market",
    category: "restaurante",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80",
    rating: 4.5,
    duration: "1 h 30 min",
    city: "Lisboa",
    description: "Mercado gastronomico con cocina local contemporanea."
  },
  {
    id: "place-4",
    name: "Castillo de San Jorge",
    category: "monumento",
    image: "https://images.unsplash.com/photo-1589315837589-8af4a8d0ec08?auto=format&fit=crop&w=900&q=80",
    rating: 4.6,
    duration: "2 h",
    city: "Lisboa",
    description: "Fortaleza historica con paseo por murallas."
  },
  {
    id: "place-5",
    name: "Parque Eduardo VII",
    category: "parque",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",
    rating: 4.4,
    duration: "1 h",
    city: "Lisboa",
    description: "Jardines amplios para una pausa tranquila."
  },
  {
    id: "place-6",
    name: "Playa de Carcavelos",
    category: "playa",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    rating: 4.7,
    duration: "Medio dia",
    city: "Lisboa",
    description: "Arena amplia y buen ambiente junto al Atlantico."
  }
];

export const initialTrips: Trip[] = [
  {
    id: "trip-lisbon",
    name: "Escapada creativa",
    destination: "Lisboa",
    country: "Portugal",
    startDate: "2026-07-10",
    endDate: "2026-07-14",
    type: "cultura",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80",
    savedPlaces: mockPlaces.slice(0, 5),
    itinerary: [
      {
        day: 1,
        date: "2026-07-10",
        items: [
          { id: "item-1", place: mockPlaces[0], time: "10:00", visited: false },
          { id: "item-2", place: mockPlaces[2], time: "13:30", visited: false }
        ]
      },
      {
        day: 2,
        date: "2026-07-11",
        items: [{ id: "item-3", place: mockPlaces[3], time: "11:00", visited: true }]
      }
    ],
    notes: "Reservar mesa para la primera noche y comprar tarjetas de transporte."
  },
  {
    id: "trip-kyoto",
    name: "Ruta por templos",
    destination: "Kioto",
    country: "Japon",
    startDate: "2026-10-02",
    endDate: "2026-10-09",
    type: "cultura",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    savedPlaces: mockPlaces.slice(1, 4),
    itinerary: [],
    notes: ""
  }
];
