import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import "./styles/print.css";
import "./styles/pages.css";

const Services = lazy(() => import("./pages/Services.jsx"));
const Products = lazy(() => import("./pages/Products.jsx"));
const Studio = lazy(() => import("./pages/Studio.jsx"));
const Work = lazy(() => import("./pages/Work.jsx"));
const Process = lazy(() => import("./pages/Process.jsx"));
const Events = lazy(() => import("./pages/Events.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Loading() {
  return (
    <div className="loading" role="status">
      <span className="loading__dot" aria-hidden="true" />
      Inking the page…
    </div>
  );
}

export default function App() {
  return (
    <TooltipProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Nav />
      <main id="main">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/work" element={<Work />} />
            <Route path="/process" element={<Process />} />
            <Route path="/events" element={<Events />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </TooltipProvider>
  );
}
