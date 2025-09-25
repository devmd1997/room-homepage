import Image from 'next/image';
import styles from './aboutUs.module.scss';

export default function AboutUs () {
    return (
        <section className={styles.aboutUs} style={{
            gridColumnStart: 3,
            gridColumnEnd: 5
        }}>
            <div className={styles.textContent}>
                <h1 className="text-preset-2">We are available all across the globe</h1>
                <p className='text-preset-3-medium'>With stores all over the world, it&apos;s easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don&apos;t hesitate to contact us today.</p>
            </div>
            <button className={styles.shopNowButton}>
                <span className='text-preset-4'>Shop Now</span>
                <Image width={54} height={12} src='icon-arrow.svg' alt='arrow' />
            </button>
        </section>
    )
}