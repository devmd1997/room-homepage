"use client"

import { useMediaQuery } from "@mui/material";
import { CSSProperties, useState } from "react";
import styles from './hero.module.scss';
import NavHeader from "../navHeader/NavHeader";
import Image from "next/image";

export default function Hero() {
    const isTablet = useMediaQuery('(min-width: 768px)');
    const [index, setIndex] = useState(1);
    const backgroundImage = `${isTablet ? 'desktop' : 'mobile'}-image-hero-${index}.jpg`;

    const nextImage = () => {
        const newIndex = index === 3 ? 1 : index + 1;
        setIndex(newIndex);
    }

    const prevImage = () => {
        console.log(index);
        const newIndex = index === 1 ? 3 : index - 1;
        setIndex(newIndex);
    }

    console.log(backgroundImage);
    const backgroundStyle: CSSProperties = {
        backgroundImage: `url(/${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    } 
    return (
        <div style={backgroundStyle} className={styles.hero} >
            <div className={styles.heroOverlay} />
            <NavHeader />
            <div className={styles.buttonContainer}>
                <button id="left-button" className={styles.iconButton} onClick={prevImage}>
                    <Image width={8} height={16} src="icon-angle-left.svg" alt="left arrow" />
                </button>
                <button id="right-button" className={styles.iconButton} onClick={nextImage}>
                    <Image width={8} height={16} src="icon-angle-right.svg" alt="right arrow" />
                </button>
            </div>
        </div>
    )
}