"use client";

import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OPEN_APPLICATION } from "@/data/careers";
import { useApplication } from "./ApplicationContext";

export default function OpenApplicationButton() {
  const { apply } = useApplication();
  return <Button onClick={() => apply(OPEN_APPLICATION)} className="mt-7">Send an open application <ArrowDown size={15} /></Button>;
}
