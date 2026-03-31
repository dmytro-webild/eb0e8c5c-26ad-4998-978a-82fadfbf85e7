"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';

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

  <div id="menu-grid" data-section="menu-grid">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "m1",
          name: "Margherita",
          price: "₹399",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-fresh-cheese-salad_23-2150096949.jpg?_wi=2",
        },
        {
          id: "m2",
          name: "Pepperoni",
          price: "₹499",
          imageSrc: "http://img.b2bpic.net/free-photo/assorted-meat-pizza-with-jamon-olives_501050-786.jpg?_wi=2",
        },
        {
          id: "m3",
          name: "Veggie Feast",
          price: "₹449",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-vegan-pizza-social-post_23-2151895467.jpg?_wi=2",
        },
      ]}
      title="Our Full Menu"
      description="Choose your flavor."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      title="Menu FAQs"
      description="Common questions about our menu."
      faqs={[
        {
          id: "f1",
          title: "Do you have vegan options?",
          content: "Yes, try our Veggie Feast without cheese.",
        },
        {
          id: "f2",
          title: "Is delivery available?",
          content: "We deliver across Lucknow within 5km.",
        },
      ]}
      faqsAnimation="slide-up"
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
