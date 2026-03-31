"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCatalogItem from '@/components/ecommerce/productCatalog/ProductCatalogItem';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="medium"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Menu",
          id: "/menu",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Order",
          id: "/order",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="Pizza Brothers"
    />
  </div>

  <div id="ecommerce" data-section="ecommerce">
      <ProductCatalogItem
      product={{
        id: "c1",
        name: "Classic Margherita",
        price: "₹399",
        rating: 5,
        imageSrc: "http://img.b2bpic.net/free-photo/delicious-fresh-cheese-salad_23-2150096949.jpg?_wi=3",
      }}
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      title="Trusted by Thousands"
      description="Join our community of happy pizza lovers."
      names={[
        "Zomato",
        "Swiggy",
        "TripAdvisor",
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Pizza Brothers"
      copyrightText="© 2025 Pizza Brothers. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
