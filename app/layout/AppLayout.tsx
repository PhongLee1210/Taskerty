"use client";

import { ReactNode } from "react";
import { Providers } from "@/app/providers/Providers";

export function AppLayout({ children }: { children: ReactNode }) {
  return <Providers>{children}</Providers>;
}
