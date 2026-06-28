import Head from 'next/head';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import ScrollingBanner from '../components/ScrollingBanner/ScrollingBanner';
import ProductOverview from '../components/ProductOverview/ProductOverview';
import Benefits from '../components/Benefits/Benefits';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import Features from '../components/Features/Features';
import Impact from '../components/Impact/Impact';
import Testimonials from '../components/Testimonials/Testimonials';
import FAQ from '../components/FAQ/FAQ';
import Subscribe from '../components/Subscribe/Subscribe';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Markr — AI-powered assessment for K–12</title>
        <meta name="description" content="Markr gives your teachers AI-powered tools to create, assign and automatically mark assessments." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <ScrollingBanner />
        <ProductOverview />
        <Benefits />
        <HowItWorks />
        <Features />
        <Impact />
        <Testimonials />
        <FAQ />
        <Subscribe />
      </main>
      <Footer />
    </>
  );
}
