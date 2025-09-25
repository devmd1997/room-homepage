import styles from './aboutUs.module.scss'

export default function AboutUs2 () {
    return (
        <section className={`${styles.aboutUs} ${styles.secondary}`} style={{
            gridColumnStart: 2,
            gridColumnEnd: 4,
        }}>
            <div className={styles.textContent}>
                <h1 className='text-preset-3-bold'>ABOUT OUR FURNITURE</h1>
                <p className='text-preset-3-medium'>Our multifunctional collection blends design and function to suit your individual taste. Make each room unique, or pick a cohesive theme that best express your interests and what inspires you. Find the furniture pieces you need, from traditional to contemporary styles or anything in between. Product specialists are available to help you create your dream space.</p>  
            </div>
        </section>
    )
}