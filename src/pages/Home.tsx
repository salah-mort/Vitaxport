import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { ProblemSection, SolutionSection, BenefitsSection, PlanSection, ComparisonSection, UrgencySection, FinalCTA } from '../components/Sections';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';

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
            <ProblemSection />
            <SolutionSection />
            <BenefitsSection />
            <Testimonials />
            <PlanSection />
            <ComparisonSection />
            <UrgencySection />
            <FAQ />
            <FinalCTA />
        </>
    );
};
