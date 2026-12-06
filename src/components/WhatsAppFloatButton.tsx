import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { useLocation } from "wouter";

export function WhatsAppFloatButton() {
  const [location] = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (location !== "/") {
      setVisible(true);
      return;
    }

    const updateVisibility = () => {
      const hero = document.getElementById("home");
      const heroBottom = hero
        ? hero.getBoundingClientRect().bottom + window.scrollY
        : window.innerHeight;
      setVisible(window.scrollY > heroBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, [location]);

  const shouldShow = location !== "/" || visible;

  return (
    <a
      href="https://api.whatsapp.com/send/?phone=94713900047&text&type=phone_number&app_absent=0"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nexio Global on WhatsApp"
      title="Chat with us on WhatsApp"
      aria-hidden={!shouldShow}
      tabIndex={shouldShow ? 0 : -1}
      className={`fixed right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-[opacity,transform] duration-300 ease-out hover:scale-105 hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:right-7 ${
        shouldShow ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom))" }}
    >
      <SiWhatsapp size={29} aria-hidden="true" />
    </a>
  );
}
