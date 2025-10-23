import React from "react";
import Card  from "@/components/Card";
import Link from "next/link";

type Props = {
  venuesJson: Promise<VenueJson> | VenueJson;
};

export default async function VenueCatalog({ venuesJson }: Props) {
  const venuesResult = await venuesJson;

  const items = venuesResult.data as VenueItem[];

  return (
    <div className="flex flex-row mx-auto pb-[15px] justify-evenly">
      {items.map((item) => (
        <div key={item.id} className="w-1/5">
          <Link href={`/venue/${item.id}`}>
            <Card venueName={item.name} imgSrc={item.picture} />
          </Link>
        </div>
      ))}
    </div>
  );
}