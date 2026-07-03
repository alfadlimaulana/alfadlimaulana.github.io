import { useEffect } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "../index.css";
import { Outlet, useLocation } from "react-router-dom";
import ChatWidget from "@/components/chat/ChatWidget";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.init();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Nav />
      <Outlet />
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;
