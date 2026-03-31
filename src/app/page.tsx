"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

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

  <div id="hero" data-section="hero">
      <HeroLogoBillboardSplit
      background={{
        variant: "gradient-bars",
      }}
      logoText="Pizza Brothers"
      description="Better Food, Better Mood. Crafted with love, served with passion."
      buttons={[
        {
          text: "Order Now",
          href: "/order",
        },
        {
          text: "View Menu",
          href: "/menu",
        },
      ]}
      layoutOrder="default"
      imageSrc="http://img.b2bpic.net/free-photo/front-view-chef-preparing-pizza_23-2150235805.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="featured-pizzas" data-section="featured-pizzas">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Margherita Supreme",
          price: "₹399",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-fresh-cheese-salad_23-2150096949.jpg?_wi=1",
        },
        {
          id: "p2",
          name: "Pepperoni Punch",
          price: "₹499",
          imageSrc: "http://img.b2bpic.net/free-photo/assorted-meat-pizza-with-jamon-olives_501050-786.jpg?_wi=1",
        },
        {
          id: "p3",
          name: "Garden Veggie",
          price: "₹449",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-vegan-pizza-social-post_23-2151895467.jpg?_wi=1",
        },
      ]}
      title="Featured Pizzas"
      description="Hand-tossed thin crust perfection."
    />
  </div>

  <div id="stats" data-section="stats">
      <MetricCardTen
      animationType="slide-up"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Fresh Ingredients",
          subtitle: "Sourced locally daily",
          category: "Quality",
          value: "100%",
        },
        {
          id: "m2",
          title: "Affordable Price",
          subtitle: "Value for every bite",
          category: "Pricing",
          value: "Great",
        },
        {
          id: "m3",
          title: "Experience",
          subtitle: "Years of pizza craft",
          category: "Legacy",
          value: "15+",
        },
      ]}
      title="Why Pizza Brothers?"
      description="Quality that speaks for itself."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Aarav Sharma",
          role: "Foodie",
          testimonial: "The best crust I have ever had in Lucknow!",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-man-talking-smartphone-cafe_1170-689.jpg?_wi=1",
        },
        {
          id: "2",
          name: "Priya Singh",
          role: "Customer",
          testimonial: "Fresh, hot, and absolutely delicious. My go-to place.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-woman-eating-delicious-pizza_23-2150404791.jpg",
        },
        {
          id: "3",
          name: "Rohan Verma",
          role: "Pizza Fan",
          testimonial: "Generous toppings and perfect sauce balance.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-smiley-friends-eating-pizza-outdoors_23-2149872432.jpg",
        },
        {
          id: "4",
          name: "Sana Khan",
          role: "Local",
          testimonial: "Five stars! Delivery was fast and quality was high.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-making-pizza-photo-picnic-concept_169016-23338.jpg",
        },
        {
          id: "5",
          name: "Amit Kumar",
          role: "Pizza Lover",
          testimonial: "Authentic taste that brings me back every week.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-man-talking-smartphone-cafe_1170-689.jpg?_wi=2",
        },
      ]}
      title="Loved By Locals"
      description="What our hungry customers say."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Pizza Party Deals"
      description="Great options for solo diners or large groups."
      plans={[
        {
          id: "pl1",
          badge: "Popular",
          price: "₹499",
          subtitle: "For individuals",
          buttons: [
            {
              text: "Select",
              href: "/order",
            },
          ],
          features: [
            "1 Personal Pizza",
            "1 Beverage",
            "Small Side",
          ],
        },
        {
          id: "pl2",
          badge: "Best Value",
          price: "₹999",
          subtitle: "For pairs",
          buttons: [
            {
              text: "Select",
              href: "/order",
            },
          ],
          features: [
            "2 Medium Pizzas",
            "2 Beverages",
            "Side Dish",
          ],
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
