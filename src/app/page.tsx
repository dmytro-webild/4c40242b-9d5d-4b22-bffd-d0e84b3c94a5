"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Building, UserCheck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="grid"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Al Janat Mall"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Excellence in Commercial Cleaning"
      description="Al Janat Mall Cleaning brings premium-level hygiene to your commercial property, ensuring every inch reflects our commitment to perfection."
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-men-cleaning-office_23-2149345515.jpg",
          imageAlt: "Professional cleaning services",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-closeup-person-cleaning-floor-with-mop-near-yellow-caution-wet-floor-sign_181624-37077.jpg",
          imageAlt: "Advanced floor polishing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-cleaning-office_23-2150454494.jpg",
          imageAlt: "Workspace sanitization",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-men-cleaning-office_23-2149345516.jpg",
          imageAlt: "Full shot men cleaning office",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-person-cleaning-office_23-2150520590.jpg",
          imageAlt: "Professional cleaning service person cleaning office",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Why Choose Al Janat Mall"
      description={[
        "With years of experience in the commercial sector, we understand the standards required to maintain a market leading facility.",
        "Our teams are professionally trained, equipped with state-of-the-art tools, and dedicated to the highest standards of safety and cleanliness.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Deep Carpet Sanitation",
          descriptions: [
            "Deep extraction cleaning and stain removal.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-people-cleaning-office_23-2150454485.jpg",
          imageAlt: "Deep carpet sanitation",
        },
        {
          id: "f2",
          title: "Glass & Surface Polishing",
          descriptions: [
            "Crystal clear windows and polished marble flooring.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/people-taking-care-office-cleaning_23-2149374442.jpg",
          imageAlt: "Surface polishing",
        },
        {
          id: "f3",
          title: "Night Shift Services",
          descriptions: [
            "Disrupting nothing with late-night cleaning cycles.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/professional-cleaning-service-people-working-together-office_23-2150520599.jpg",
          imageAlt: "Night shift services",
        },
      ]}
      title="Comprehensive Cleaning Solutions"
      description="We specialize in tailored solutions for commercial markets, ensuring a safe, healthy, and welcoming environment for your customers and employees."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Commercial Sites",
          value: "50+",
          icon: Building,
        },
        {
          id: "m2",
          title: "Satisfied Clients",
          value: "100+",
          icon: Users,
        },
        {
          id: "m3",
          title: "Daily Staff",
          value: "200+",
          icon: UserCheck,
        },
      ]}
      title="By The Numbers"
      description="Our work speaks for itself through our consistency and dedication."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={true}
      testimonial="The service provided to our commercial space has been exemplary. Al Janat Mall is the benchmark for cleanliness in our market."
      rating={5}
      author="Sarah Ahmed, CEO"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-confident-corporate-woman-professional-entrepreneur-smiling-cross-arms-chest-smiling-enthusiastic-standing-white-background_1258-85600.jpg",
          alt: "Sarah Ahmed",
        },
        {
          src: "http://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205442.jpg",
          alt: "Mike Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-male-business-leader-team_1262-1501.jpg",
          alt: "David Wilson",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-cheerful-happy-excited-business-leadership-smiling_482257-10514.jpg",
          alt: "Emma Roberts",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-confident-businessman-wearing-glasses_158595-5359.jpg",
          alt: "John Doe",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Are your supplies safe?",
          content: "Yes, we use eco-friendly and safe materials.",
        },
        {
          id: "q2",
          title: "Do you offer flexible schedules?",
          content: "We work around your operational hours.",
        },
        {
          id: "q3",
          title: "Are you licensed?",
          content: "We are fully licensed and insured professionals.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/modern-3d-lighting-lamp-design_23-2151047621.jpg"
      title="Common Questions"
      description="Find quick answers about our cleaning standards."
      faqsAnimation="slide-up"
      imageAlt="modern office building lobby"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      text="Ready for a cleaner facility?"
      buttons={[
        {
          text: "Contact Us Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Services",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Al Janat Mall Cleaning"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
