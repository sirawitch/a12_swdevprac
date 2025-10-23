"use client";
import React, { useReducer, useState } from "react";
import Card from "./Card";
import Link from "next/link";
import { Rating } from "@mui/material";

const ratingReducer = (
  state: Map<string, number>,
  action: {
    type: string;
    payload: { venueName: string; rating: number | null };
  }
) => {
  switch (action.type) {
    case "UPDATE_RATING": {
      if (!action.payload.venueName || action.payload.rating === null) {
        return state;
      }
      return new Map(state).set(
        action.payload.venueName,
        action.payload.rating
      );
    }
    case "REMOVE_FROM_LIST": {
      const newState = new Map(state);
      return newState;
    }
    default:
      return state;
  }
};

export const venues = [
  { vid: "001", name: "The Bloom Pavilion", imgSrc: "/img/bloom.jpg" },
  { vid: "002", name: "Spark Space", imgSrc: "/img/sparkspace.jpg" },
  { vid: "003", name: "The Grand Table", imgSrc: "/img/grandtable.jpg" },
];

export default function CardPanel() {
  const [ratingMap, dispatch] = useReducer(
    ratingReducer,
    new Map([
      ["The Bloom Pavilion", 0],
      ["Spark Space", 0],
      ["The Grand Table", 0],
    ])
  );
  const [visibleVenues, setVisibleVenues] = useState(
    venues.map((venue) => venue.name)
  );

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-8 container mx-auto">
        {venues.map((venue) => (
          <div key={venue.name} className="flex flex-col items-center">
            <Link href={`/venue/${venue.vid}`} className="w-full">
            <Card
            key={venue.name}
            venueName={venue.name}
            imgSrc={venue.imgSrc}
            rating={ratingMap.get(venue.name) ?? 0}
            onRatingChange={(newRating) => {
              dispatch({ type: 'UPDATE_RATING', payload: { venueName: venue.name, rating: newRating } });
              setVisibleVenues(prev => {
                if (!prev.includes(venue.name)) {
                  return [...prev, venue.name];
                }
                return prev;
              });     }       }/>
                
              </Link>
          </div>
        ))}
      </div>
      <br />
      <div className="container mx-auto mt-8">
        <div className="font-bold">
          {"Venue List With Ratings : " + visibleVenues.length}
        </div>
        <br />
        <div className="grid grid-cols-1 gap-4">
          {visibleVenues.map((venueName) => (
            <div
              key={venueName}
              data-testid={venueName}
              onClick={() => {
                setVisibleVenues(
                  visibleVenues.filter((name) => name !== venueName)
                );
              }}
              className="p-4 border rounded-lg cursor-pointer transition-colors duration-200 hover:bg-red-100 flex justify-between items-center"
            >
              <span>
                {venueName}: {ratingMap.get(venueName) ?? 0} Stars
              </span>
              <button className="hover:text-red-700"></button>
            </div>
          ))}
          <br />
        </div>
      </div>
    </div>
  );
}
