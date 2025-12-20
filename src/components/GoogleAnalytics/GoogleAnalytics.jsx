import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

/**
 * Google Analytics Integration Component
 * Initializes GA4 and tracks page views automatically
 */
const GoogleAnalytics = () => {
  const location = useLocation();
  
  // Initialize Google Analytics on component mount
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    
    if (measurementId) {
      ReactGA.initialize(measurementId, {
        gaOptions: {
          siteSpeedSampleRate: 100, // Track 100% of page load times
        },
        gtagOptions: {
          send_page_view: false, // We'll manually track page views
        },
      });
      console.log('Google Analytics initialized with ID:', measurementId);
    } else {
      console.warn('Google Analytics Measurement ID not found. Add VITE_GA_MEASUREMENT_ID to your .env file');
    }
  }, []);

  // Track page views when route changes
  useEffect(() => {
    const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
    
    if (measurementId) {
      // Send page view to Google Analytics
      ReactGA.send({
        hitType: 'pageview',
        page: location.pathname + location.search,
        title: document.title,
      });
      
      console.log('Page view tracked:', location.pathname);
    }
  }, [location]);

  return null; // This component doesn't render anything
};

export default GoogleAnalytics;
