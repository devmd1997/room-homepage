import AboutUs from "@/components/aboutUs/aboutUs";
import AboutUs2 from "@/components/aboutUs/aboutUs2";
import Hero from "@/components/hero/Hero";
import Image from "next/image";


export default function Home() {
  return (
   <>
   <Hero />
   <AboutUs />
   <div className="displayImage">
     <Image
        fill
        src="/image-about-dark.jpg"
        alt="about us"
        sizes="100vw, (min-width: 1440px) 33vw"
        style={{ objectFit: 'cover' }}/>
   </div>
   <AboutUs2 />
   <div className="displayImage">
     <Image
        fill
        src="/image-about-light.jpg"
        alt="about us"
        sizes="100vw"
        style={{ objectFit: 'cover' }}/>
   </div>
   </>
  );
}
