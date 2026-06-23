import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import CategoryShowcase from '../components/CategoryShowcase'
import FeaturedSarees from '../components/FeaturedSarees'
import ThreeDShowcase from '../components/ThreeDShowcase'
import BestSellers from '../components/BestSellers'
import NewArrivals from '../components/NewArrivals'
import Testimonials from '../components/Testimonials'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Dinesh Tex | Tradition Woven with Elegance</title>
        <meta name="description" content="Premium Traditional Tamil Silk Sarees. Kanchipuram Silk, Bridal Collection, Temple Border Sarees." />
      </Helmet>
      <Hero />
      <CategoryShowcase />
      <FeaturedSarees />
      <ThreeDShowcase />
      <BestSellers />
      <NewArrivals />
      <Testimonials />
      <ContactSection />
    </>
  )
}
