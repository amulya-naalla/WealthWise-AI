"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

const GLOSSARY: Record<string, string> = {
  "LTCG": "Profit from investments held for more than 1 year. Taxed at 10% above ₹1 Lakh.",
  "STCG": "Profit from investments held for less than 1 year. Taxed at 15%.",
  "NAV": "Net Asset Value: The price of one unit of a mutual fund.",
  "SIP": "Systematic Investment Plan: Auto-investing a fixed amount monthly.",
  "XIRR": "Your actual annual return rate, accounting for multiple investments over time.",
  "Volatility": "How much the price of an asset swings up and down.",
  "SGB": "Sovereign Gold Bonds: Government-backed gold investment with 2.5% interest.",
  "ETF": "Exchange Traded Fund: Like a mutual fund, but traded on the stock exchange.",
  "Asset Allocation": "How your money is divided across stocks, gold, FDs, etc.",
};

const SIMPLIFIED_LABELS: Record<string, string> = {
  "LTCG": "Long-term Profit",
  "STCG": "Short-term Profit",
  "NAV": "Unit Price",
  "SIP": "Monthly Auto-save",
  "XIRR": "Growth Rate",
  "Volatility": "Risk Level",
  "Asset Allocation": "Money Mix",
};

interface BeginnerModeContextType {
  isBeginnerMode: boolean;
  setBeginnerMode: (val: boolean) => void;
  translate: (term: string) => string;
  getDefinition: (term: string) => string | null;
}

const BeginnerModeContext = createContext<BeginnerModeContextType | undefined>(undefined);

export function BeginnerModeProvider({ children }: { children: ReactNode }) {
  const [isBeginnerMode, setIsBeginnerMode] = useState(false);

  // Load preference from local storage
  useEffect(() => {
    const saved = localStorage.getItem("beginnerMode");
    if (saved === "true") setIsBeginnerMode(true);
  }, []);

  const handleSetBeginnerMode = (val: boolean) => {
    setIsBeginnerMode(val);
    localStorage.setItem("beginnerMode", String(val));
  };

  const translate = (term: string) => {
    if (!isBeginnerMode) return term;
    return SIMPLIFIED_LABELS[term] || term;
  };

  const getDefinition = (term: string) => {
    return GLOSSARY[term] || null;
  };

  return (
    <BeginnerModeContext.Provider value={{ 
      isBeginnerMode, 
      setBeginnerMode: handleSetBeginnerMode, 
      translate, 
      getDefinition 
    }}>
      {children}
    </BeginnerModeContext.Provider>
  );
}

export function useBeginnerMode() {
  const context = useContext(BeginnerModeContext);
  if (context === undefined) {
    throw new Error("useBeginnerMode must be used within a BeginnerModeProvider");
  }
  return context;
}

// JargonWrapper Component
export function Jargon({ children, term }: { children: ReactNode, term?: string }) {
  const { isBeginnerMode, getDefinition } = useBeginnerMode();
  const jargonTerm = term || (typeof children === 'string' ? children : "");
  const definition = getDefinition(jargonTerm);

  if (!isBeginnerMode || !definition) return <>{children}</>;

  return (
    <span 
      style={{ 
        borderBottom: "1px dashed var(--teal)", 
        cursor: "help",
        position: "relative"
      }}
      data-tooltip={definition}
    >
      {children}
    </span>
  );
}
