'use client';

import { createContext, useContext, useState } from 'react';
import { teas } from '@/lib/data';

/** Shared "selected tea" so Our teas and the brew timer stay in step. */
const Ctx = createContext<{ teaId: string; setTeaId: (id: string) => void }>({
  teaId: teas[0].id,
  setTeaId: () => {}
});

export function TeaProvider({ children }: { children: React.ReactNode }) {
  const [teaId, setTeaId] = useState(teas[0].id);
  return <Ctx.Provider value={{ teaId, setTeaId }}>{children}</Ctx.Provider>;
}

export const useTea = () => useContext(Ctx);
