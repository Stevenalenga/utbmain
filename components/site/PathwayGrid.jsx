"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { home } from "@/lib/siteContent";

function Cards() {
  const params = useSearchParams();
  const active = params.get("audience");

  return (
    <div className="grid-4">
      {home.pathways.map((path) => {
        const className = `card${active === path.id ? " is-active" : ""}`;
        return (
          <article key={path.id} id={`pathway-${path.id}`} className={className}>
            <span className="index-num">{path.index}</span>
            <p className="kicker" style={{ marginTop: "0.65rem" }}>{path.audience}</p>
            <h3>{path.title}</h3>
            <p>{path.body}</p>
            <div className="btn-row">
              {path.external ? (
                <a className="btn btn-primary" href={path.href} target="_blank" rel="noreferrer">
                  {path.cta}
                </a>
              ) : (
                <Link className="btn btn-primary" href={path.href}>
                  {path.cta}
                </Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function Fallback() {
  return (
    <div className="grid-4">
      {home.pathways.map((path) => (
        <article key={path.id} id={`pathway-${path.id}`} className="card">
          <span className="index-num">{path.index}</span>
          <h3>{path.title}</h3>
          <p>{path.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function PathwayGrid() {
  return (
    <Suspense fallback={<Fallback />}>
      <Cards />
    </Suspense>
  );
}
