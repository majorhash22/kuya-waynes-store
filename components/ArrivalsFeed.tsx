"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { arrivals } from "@/data/store";
import { AtlasImage } from "./AtlasImage";
import { ArrowIcon } from "./Icons";

type LocalArrival = {
  id: string;
  name: string;
  description: string;
  date: string;
  image?: string;
  atlasPosition?: string;
};

export function ArrivalsFeed({ limit }: { limit?: number }) {
  const [local, setLocal] = useState<LocalArrival[]>([]);

  useEffect(() => {
    const stored = window.localStorage.getItem("kuya-waynes-arrivals-v1");
    if (stored) {
      try {
        setLocal(JSON.parse(stored) as LocalArrival[]);
      } catch {
        window.localStorage.removeItem("kuya-waynes-arrivals-v1");
      }
    }
  }, []);

  const entries = [...local, ...arrivals].slice(0, limit);

  return (
    <div className="arrival-rail">
      {entries.map((arrival) => (
        <article className="arrival-card" key={arrival.id} data-reveal>
          {arrival.image ? (
            <div className="arrival-image">
              <Image src={arrival.image} alt="" fill sizes="(max-width: 700px) 80vw, 25vw" />
            </div>
          ) : (
            <AtlasImage type="product" position={arrival.atlasPosition ?? "50% 0%"} label={arrival.name} className="arrival-image" />
          )}
          <p className="utility-label">{arrival.date}</p>
          <h3>{arrival.name}</h3>
          <p>{arrival.description}</p>
        </article>
      ))}
      {limit ? (
        <Link className="arrival-more" href="/whats-new">
          <span>See what else is new</span>
          <ArrowIcon size={26} />
        </Link>
      ) : null}
    </div>
  );
}
