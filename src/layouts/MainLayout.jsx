import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import WhatsAppFloat from "../components/WhatsAppFloat/WhatsAppFloat";

const MainLayout = ({ children }) => (
  <>
    <Header />
    <main>{children}</main>
    <Footer />
    <WhatsAppFloat />
  </>
);

export default MainLayout;
