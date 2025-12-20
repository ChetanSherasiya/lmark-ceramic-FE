import SEOHelmet from "../../components/SEOHelmet/SEOHelmet";
import HeroSlider from "../../components/HeroSlider/HeroSlider";
import ProductSection from "../../components/ProductSection/ProductSection";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import HelpSection from "../../components/HelpSection/HelpSection";

const Home = () => {
  // Structured Data for Organization
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "LMark Ceramic",
    "alternateName": "Lmark Ceramic",
    "url": "https://www.lmarkceramic.in",
    "logo": "https://www.lmarkceramic.in/favicon.svg",
    "description": "Leading ceramic tiles supplier and trader in Morbi, Gujarat, offering premium wall tiles, porcelain tiles, GVT/PGVT tiles for residential and commercial spaces across India.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Morbi",
      "addressRegion": "Gujarat",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "22.8173",
      "longitude": "70.8378"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-99785-58058",
      "contactType": "Customer Service",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi", "Gujarati"]
    },
    "email": "lmarkceramicmorbi@gmail.com",
    "areaServed": {
      "@type": "Country",
      "name": "India"
    },
    "sameAs": []
  };

  // LocalBusiness Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "LMark Ceramic",
    "image": "https://www.lmarkceramic.in/favicon.svg",
    "description": "Premium ceramic tiles supplier in Morbi, Gujarat. We offer high-quality wall tiles, porcelain tiles, GVT/PGVT tiles for homes and commercial spaces across India.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Morbi",
      "addressRegion": "GJ",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "22.8173",
      "longitude": "70.8378"
    },
    "url": "https://www.lmarkceramic.in",
    "telephone": "+91-99785-58058",
    "email": "lmarkceramicmorbi@gmail.com",
    "priceRange": "₹₹",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <>
      <SEOHelmet
        title="LMark Ceramic - Premium Tiles Supplier in Morbi, Gujarat"
        description="Discover premium ceramic, porcelain, and GVT/PGVT tiles at LMark Ceramic, Morbi. Leading tiles supplier in Gujarat, India offering modern and durable tile collections for residential and commercial spaces."
        keywords="ceramic tiles, porcelain tiles, GVT tiles, PGVT tiles, wall tiles, floor tiles, Morbi tiles, Gujarat tiles, tiles supplier India, premium tiles, vitrified tiles, Morbi ceramic, tiles trading company"
        ogType="website"
        breadcrumbs={[
          { name: "Home", url: "/" }
        ]}
        structuredData={[organizationSchema, localBusinessSchema]}
      />

      <HeroSlider />
      <ProductSection />
      <WhyChooseUs />
      <HelpSection />
    </>
  );
};

export default Home;
