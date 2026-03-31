"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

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

  <div id="contact-info" data-section="contact-info">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Visit Us"
      title="Get in touch"
      description="Have questions or want to book a table in Lucknow?"
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/front-view-chef-preparing-pizza_23-2150235805.jpg?_wi=2"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Join Us"
      title="Follow our journey"
      description="Stay updated with our latest offers on social media."
      buttons={[
        {
          text: "Instagram",
          href: "#",
        },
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
