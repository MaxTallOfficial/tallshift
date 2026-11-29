import {createContext,useContext,type ReactNode} from 'react';
/** paidPreviewOrigin: separate origin serving built demos of paid examples (no readable source). */
export interface Platform {production: boolean; previewOrigin: string; paidPreviewOrigin?: string}
const context = createContext<Platform>({production: false,previewOrigin: '',paidPreviewOrigin: ''});
export function PlatformProvider({value,children}: {value: Platform;children: ReactNode}) {return <context.Provider value={value}>{children}</context.Provider>;}
export const usePlatform = () => useContext(context);
