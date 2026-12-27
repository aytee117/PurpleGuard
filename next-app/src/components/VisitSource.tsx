"use client";

import { useEffect } from "react";
import { getVisitSource } from "@/lib/visit-source";

/** Loads the visit source with the first page, so it survives moving to another page before signing up. */
export function VisitSource() {
  useEffect(() => {
    getVisitSource();
  }, []);
  return null;
}
