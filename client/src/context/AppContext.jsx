import { createContext, useContext } from 'react';

export const AppContext = createContext({
  lang: 'en-IN',
  setLang: () => {},
  dark: false,
  toggleDark: () => {},
});

export function useApp() {
  return useContext(AppContext);
}
