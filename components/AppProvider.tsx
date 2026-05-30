"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initialTrips, mockPlaces } from "@/data/mock";
import { createId } from "@/lib/utils";
import type { Place, Trip, TripType } from "@/types";

type NewTripInput = {
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  type: TripType;
};

type AppContextValue = {
  trips: Trip[];
  places: Place[];
  addTrip: (trip: NewTripInput) => Trip;
  addPlaceToItinerary: (tripId: string, place: Place) => void;
  addMockPlaceToItinerary: (tripId: string, day: number) => void;
  toggleVisited: (tripId: string, itemId: string) => void;
  updateNotes: (tripId: string, notes: string) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [trips, setTrips] = useState<Trip[]>(initialTrips);

  useEffect(() => {
    const stored = window.localStorage.getItem("tripplan-trips");
    if (stored) {
      setTrips(JSON.parse(stored) as Trip[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("tripplan-trips", JSON.stringify(trips));
  }, [trips]);

  const addTrip = (input: NewTripInput) => {
    const trip: Trip = {
      id: createId("trip"),
      name: input.name,
      destination: input.destination,
      country: "Por definir",
      startDate: input.startDate,
      endDate: input.endDate,
      type: input.type,
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
      savedPlaces: mockPlaces,
      itinerary: [
        {
          day: 1,
          date: input.startDate,
          items: []
        }
      ],
      notes: ""
    };

    setTrips((current) => [trip, ...current]);
    return trip;
  };

  const addPlaceToItinerary = (tripId: string, place: Place) => {
    setTrips((current) =>
      current.map((trip) => {
        if (trip.id !== tripId) return trip;
        const days = trip.itinerary.length ? trip.itinerary : [{ day: 1, date: trip.startDate, items: [] }];
        const targetDay = days[0];
        const nextItem = {
          id: createId("item"),
          place,
          time: `${String(9 + targetDay.items.length * 2).padStart(2, "0")}:00`,
          visited: false
        };
        return {
          ...trip,
          itinerary: [{ ...targetDay, items: [...targetDay.items, nextItem] }, ...days.slice(1)]
        };
      })
    );
  };

  const addMockPlaceToItinerary = (tripId: string, day: number) => {
    const place = mockPlaces[Math.floor(Math.random() * mockPlaces.length)];
    setTrips((current) =>
      current.map((trip) => {
        if (trip.id !== tripId) return trip;
        const days = trip.itinerary.length ? trip.itinerary : [{ day: 1, date: trip.startDate, items: [] }];
        const itinerary = days.map((itineraryDay) => {
          if (itineraryDay.day !== day) return itineraryDay;
          return {
            ...itineraryDay,
            items: [
              ...itineraryDay.items,
              {
                id: createId("item"),
                place,
                time: `${String(10 + itineraryDay.items.length * 2).padStart(2, "0")}:30`,
                visited: false
              }
            ]
          };
        });
        return { ...trip, itinerary };
      })
    );
  };

  const toggleVisited = (tripId: string, itemId: string) => {
    setTrips((current) =>
      current.map((trip) =>
        trip.id === tripId
          ? {
              ...trip,
              itinerary: trip.itinerary.map((day) => ({
                ...day,
                items: day.items.map((item) =>
                  item.id === itemId ? { ...item, visited: !item.visited } : item
                )
              }))
            }
          : trip
      )
    );
  };

  const updateNotes = (tripId: string, notes: string) => {
    setTrips((current) => current.map((trip) => (trip.id === tripId ? { ...trip, notes } : trip)));
  };

  const value = useMemo(
    () => ({
      trips,
      places: mockPlaces,
      addTrip,
      addPlaceToItinerary,
      addMockPlaceToItinerary,
      toggleVisited,
      updateNotes
    }),
    [trips]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
}
