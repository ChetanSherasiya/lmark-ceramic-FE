import SEOHelmet from "../../components/SEOHelmet/SEOHelmet";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import ContactForm from "../../components/ContactForm/ContactForm";

const Contact = () => {
  // Contact Page Schema
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact LMark Ceramic",
    "description": "Get in touch with LMark Ceramic for premium ceramic tiles inquiries in Morbi, Gujarat, India",
    "mainEntity": {
      "@type": "LocalBusiness",
      "name": "LMark Ceramic",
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
      "email": "lmarkceramicmorbi@gmail.com",
      "telephone": ["+91-99785-58058", "+91-88661-05911"],
      "areaServed": {
        "@type": "Country",
        "name": "India"
      }
    }
  };

  return (
    <>
      <SEOHelmet
        title="Contact Us - LMark Ceramic Tiles Supplier Morbi, Gujarat"
        description="Contact LMark Ceramic for premium ceramic, porcelain, and GVT/PGVT tiles inquiries. Located in Morbi, Gujarat. Email: lmarkceramicmorbi@gmail.com | Phone: +91-99785-58058"
        keywords="contact LMark Ceramic, ceramic tiles supplier contact, Morbi tiles contact, Gujarat tiles enquiry, tiles supplier phone number, ceramic tiles Morbi address"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Contact Us", url: "/contact" }
        ]}
        structuredData={contactPageSchema}
      />
      <div className="hero">
				<div className="container">
					<div className="row justify-content-between">
						<div className="col-lg-7">
							<SectionHeader
                title="Contact Us"
                subtitle="Let’s talk about your project — we’re here to help bring your ideas to life."
              />
						</div>
						<div className="col-lg-5">
							<div className="hero-img-wrap"></div>
						</div>
					</div>
				</div>
			</div>
      <div className="untree_co-section">
      <div className="container">
        <div className="block">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-10 pb-4">
              <div className="row mb-5">
                {/* <div className="col-12 col-md-6 col-lg-4 mb-3 mb-lg-0">
                  <div className="service no-shadow align-items-center link horizontal d-flex active" data-aos="fade-left" data-aos-delay="0">
                    <div className="service-icon color-1 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-geo-alt-fill" viewBox="0 0 16 16">
                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"></path>
                      </svg>
                    </div> 
                    <div className="service-contents">
                      <p>601, Ram Villa Apartment, Ravapar Road, Morbi, Gujarat, India - 363641</p>
                    </div> 
                  </div> 
                </div> */}

                <div className="col-12 col-md-6 col-lg-4 mb-3 mb-lg-0">
                  <div className="service no-shadow align-items-center link horizontal d-flex active" data-aos="fade-left" data-aos-delay="0">
                    <div className="service-icon color-1 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-envelope-fill" viewBox="0 0 16 16">
                        <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555zM0 4.697v7.104l5.803-3.558L0 4.697zM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757zm3.436-.586L16 11.801V4.697l-5.803 3.546z"></path>
                      </svg>
                    </div>
                    <div className="service-contents">
                      <p>lmarkceramicmorbi@gmail.com</p>
                    </div> 
                  </div> 
                </div>

                <div className="col-12 col-md-6 col-lg-4 mb-3 mb-lg-0">
                  <div className="service no-shadow align-items-center link horizontal d-flex active" data-aos="fade-left" data-aos-delay="0">
                    <div className="service-icon color-1 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-telephone-fill" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"></path>
                      </svg>
                    </div> 
                    <div className="service-contents">
                      <p><span>+91 99785 58058</span><br /><span>+91 88661 05911</span></p>
                    </div> 
                  </div>
                </div>

                <div className="col-12 col-md-6 col-lg-4 mb-3 mb-lg-0">
                  <div className="service no-shadow align-items-center link horizontal d-flex active" data-aos="fade-left" data-aos-delay="0">
                    <div className="service-icon color-1 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-whatsapp" viewBox="0 0 16 16">
                        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"></path>
                      </svg>
                    </div> 
                    <div className="service-contents">
                      <p>
                        <a 
                          className="whatsapp-contact-link"
                          href="https://wa.me/919978558058?text=Hello!%20I%20am%20interested%20in%20your%20ceramic%20tiles."
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          +91 99785 58058
                        </a>
                      </p>
                    </div> 
                  </div> 
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Contact;

