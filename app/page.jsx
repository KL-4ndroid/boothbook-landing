import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import FeaturePreview from '@/components/FeaturePreview';
import PlansSection from '@/components/PlansSection';
import LaunchStatus from '@/components/LaunchStatus';
import FutureSection from '@/components/FutureSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <FeaturePreview />
        <PlansSection />
        <LaunchStatus />
        <FutureSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
