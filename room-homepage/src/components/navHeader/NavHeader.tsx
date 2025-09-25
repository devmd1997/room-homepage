'use client'

import { useContext, useEffect, useState } from 'react';
import styles from './header.module.scss';
import Image from 'next/image';
import { MenuBarContext } from '@/providers/MenuBarProvider';
export default function NavHeader() {
    const {isOpen, setIsOpen} = useContext(MenuBarContext);
    const [selectedItem, setSelectedItem] = useState('home');
    const navItems = ['home', 'shop', 'about', 'contact'];

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen])

    return (
        <div className={styles.navHeader}>
            <button className={styles.navMenu} >
                <Image src='icon-hamburger.svg' width={20} height={14} alt='menu' onClick={() => setIsOpen(true)}/>
            </button>
            <div className={styles.logoContainer}>
                <Image src='logo.svg' width={61} height={13} alt='logo' />
            </div>
            <ul className={styles.navLinks}>
                {navItems.map((item) => (
                    <li 
                        key={item}
                        className={`text-preset-3-semi-bold ${selectedItem === item ? styles.selected : ''}`}
                        onClick={() => setSelectedItem(item)}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    )
}