import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { StoryPreview, Services, ValuesSection } from '../components/Sections';
import { Contact } from '../components/Contact';
import { FAQ } from '../components/FAQ';
import { Testimonials } from '../components/Testimonials';

export const Home = () => {
    useEffect(() => {
        const hash = window.location.hash;
        if (hash) {
            const targetId = hash.replace('#', '');
            const element = document.getElementById(targetId);
            if (element) {
                setTimeout(() => {
                    const navHeight = 100;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - navHeight;
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        }
    }, []);

    return (
        <>
            <Hero />
            <StoryPreview />
            <Services />
            <ValuesSection />
            <Testimonials />
            <FAQ />
            <Contact />
        </>
    );
};
