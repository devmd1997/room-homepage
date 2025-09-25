"use client"

import styles from './menuBar.module.scss';
import { MenuBarContext } from "@/providers/MenuBarProvider"
import Image from 'next/image';
import { useContext } from "react"

export default function MenuBar() {
    const {isOpen, setIsOpen} = useContext(MenuBarContext);
    const content = () => (
        <>
            <nav className={styles.menuBar}>
                <button onClick={() => setIsOpen(false)}>
                    <Image src='/icon-close.svg' width={16} height={16} alt='close' />
                </button>
                <ul>
                        <li className='text-preset-3-semi-bold'>home</li>
                        <li className='text-preset-3-semi-bold'>shop</li>
                        <li className='text-preset-3-semi-bold'>about</li>
                        <li className='text-preset-3-semi-bold'>contact</li>
                    </ul>
            </nav>

            <div className={styles.menuOverlay} onClick={() => setIsOpen(false)} />
        </>
    )
    return (
       <>
       {isOpen && content()}
       </> 
    )
}