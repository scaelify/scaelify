"use client";

import { createContext, useContext, useState } from "react";
import { scrollToTarget } from "@/lib/scroll";

/* Shares the visitor's name and chosen role between the hero, the job cards and the form. */

type Application = { name: string; role: string; setName: (name: string) => void; setRole: (role: string) => void; apply: (role: string) => void };

const Context = createContext<Application | null>(null);

export function useApplication() {
  const value = useContext(Context);
  if (!value) throw new Error("useApplication must be used inside <ApplicationProvider>");
  return value;
}

export function ApplicationProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  /** Picks the role, moves to the form and puts the cursor in the first field. */
  const apply = (next: string) => {
    setRole(next);
    const section = document.getElementById("apply");
    if (!section) return;
    scrollToTarget(section);
    section.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  };

  return <Context.Provider value={{ name, role, setName, setRole, apply }}>{children}</Context.Provider>;
}
