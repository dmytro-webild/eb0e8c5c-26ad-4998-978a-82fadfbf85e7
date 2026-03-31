"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import FooterCard from '@/components/sections/footer/FooterCard';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import { Pizza, Users } from "lucide-react";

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

  <div id="about-story" data-section="about-story">
      <AboutMetric
      useInvertedBackground={false}
      title="15+ Years of Crust Innovation"
      metrics={[
        {
          label: "Pizzas Sold",
          value: "1M+",
          icon: Pizza,
        },
        {
          label: "Staff",
          value: "50+",
          icon: Users,
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="team-bio" data-section="team-bio">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      members={[
        {
          id: "c1",
          name: "Chef Marco",
          role: "Head Pizzaiolo",
          description: "15 years of dough expertise.",
          imageSrc: "http://img.b2bpic.net/free-photo/pide-with-sausages-bell-pepper-cheese-meat-side-view_141793-12465.jpg?_wi=1",
        },
        {
          id: "c2",
          name: "Chef Elena",
          role: "Pastry Head",
          description: "Master of desserts and pasta.",
          imageSrc: "http://img.b2bpic.net/free-photo/pide-with-sausages-bell-pepper-cheese-meat-side-view_141793-12465.jpg?_wi=2",
        },
        {
          id: "c3",
          name: "Chef Rahul",
          role: "Sous Chef",
          description: "Ingredient sourcing expert.",
          imageSrc: "http://img.b2bpic.net/free-photo/pide-with-sausages-bell-pepper-cheese-meat-side-view_141793-12465.jpg?_wi=3",
        },
      ]}
      title="Our Expert Chefs"
      description="The masters behind your favorite pies."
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
