import { Navigation } from "@/components/navigation"
import { ScrollProgress } from "@/components/scroll-progress"
import { SectionWrapper } from "@/components/section-wrapper"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { FeaturesSection } from "@/components/features-section"
import { DemoSection } from "@/components/demo-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { GallerySection } from "@/components/gallery-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { SectionSeparator } from "@/components/section-separator"

export default function Home() {
  return (
    <>
      <Navigation />
      <ScrollProgress />
      <main className="min-h-screen bg-background">
        <SectionWrapper id="hero" className="pt-16">
          <HeroSection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="about" className="py-20 scroll-mt-20">
          <AboutSection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="features" className="py-20 scroll-mt-20">
          <FeaturesSection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="demo" className="py-20 scroll-mt-20">
          <DemoSection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="how-it-works" className="py-20 scroll-mt-20">
          <HowItWorksSection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="gallery" className="py-20 scroll-mt-20">
          <GallerySection />
        </SectionWrapper>

        <SectionSeparator />

        <SectionWrapper id="contact" className="py-20 scroll-mt-20">
          <ContactSection />
        </SectionWrapper>

        <Footer />
      </main>
    </>
  )
}
