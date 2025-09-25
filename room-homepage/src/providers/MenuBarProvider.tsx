'use client'

import { createContext, Dispatch, useState } from "react";


interface MenuBarContextType {
    isOpen: boolean;
    setIsOpen: Dispatch<React.SetStateAction<boolean>>;
}

export const MenuBarContext = createContext<MenuBarContextType>({
    isOpen: false,
    setIsOpen: () => null
})

const MenuBarProvider = ({children}: {children: React.ReactNode}) => {
    const [isOpen, setIsOpen] = useState(false);

    return(
        <MenuBarContext.Provider value={{isOpen, setIsOpen}}>
            {children}
        </MenuBarContext.Provider>
    )
}

export default MenuBarProvider;