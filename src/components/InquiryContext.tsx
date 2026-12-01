"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { SERVICES } from "@/data/agency";

interface InquiryContextValue {
  selectedService: string;
  selectServiceAndScroll: (serviceTitle: string) => void;
  setSelectedService: (serviceTitle: string) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title
  );

  const selectServiceAndScroll = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(() => {
        const nameInput = document.getElementById("contact-name");
        nameInput?.focus({ preventScroll: true });
      }, 550);
    }
  };

  return (
    <InquiryContext.Provider
      value={{ selectedService, selectServiceAndScroll, setSelectedService }}
    >
      {children}
    </InquiryContext.Provider>
  );
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) {
    throw new Error("useInquiry must be used within InquiryProvider");
  }
  return ctx;
}
