import { createContext, useContext } from 'react';

export type View = 'portfolio' | 'login' | 'dashboard';
export const ViewContext = createContext<{ view: View; setView: (v: View) => void }>({ view: 'portfolio', setView: () => {} });
export const useView = () => useContext(ViewContext);
