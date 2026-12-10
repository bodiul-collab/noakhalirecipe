import React, { useEffect } from "react";
import { ShieldCheck, Heart, Utensils, Mail, ArrowRight } from "lucide-react";
import { IMAGES } from "../data/assets";
import { AboutSection } from "../components/AboutSection";
import { updatePageSeo } from "../utils/seoHead";

export const AboutView: React.FC<{ onNavigate: (route: string) => void }> = ({
  onNavigate,
}) => {
  useEffect(() => {
    const cleanup = updatePageSeo({
      title: "About Noakhali Kitchen | Independent Halal Food Publication",
      description:
        "Discover Noakhali Kitchen, an independent publication sharing Bengali and South Asian halal-conscious recipes, culinary heritage, ingredient guides, cooking videos, and practical food resources.",
      canonicalUrl: "https://www.noakhalikitchen.com/about",
      ogType: "website",
    });
    return cleanup;
  }, []);

  return (
    <div className="w-full bg-[#FAF9F6] pb-16">
      <AboutSection
        onNavigate={onNavigate}
        isStandalonePage={true}
        className="border-b"
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Publisher Story */}
        <div className="bg-white rounded-2xl border border-[#E6E1D8] p-6 sm:p-10 space-y-6 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#E6E1D8]">
              <img
                src={IMAGES.heroBiryani}
                alt="A prepared dish representing Bengali and South Asian food traditions"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E97520] font-subheading">
                REGIONAL HERITAGE &bull; SOUTHEASTERN BENGAL
              </span>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#242423] font-serif-editorial">
                Inspired by Noakhali, Sharing a Wider Food Heritage
              </h2>

              <p className="text-sm sm:text-base text-[#3F3C38] leading-relaxed">
                Noakhali Kitchen is an independent food and culinary heritage
                publication inspired by Noakhali, a historic region in
                southeastern Bangladesh, and the wider Bengali and South Asian
                culinary traditions. Our name reflects an appreciation for
                regional food, familiar ingredients, traditional flavors, and
                the role that cooking plays in bringing families and
                communities together.
              </p>

              <p className="text-sm text-[#55514B] leading-relaxed">
                Our purpose is to make food traditions easier to discover and
                understand. We share recipes, cooking techniques, ingredient
                information, food culture articles, and practical resources
                for people interested in Bengali and South Asian cooking.
              </p>
            </div>
          </div>
        </div>

        {/* Recipe Development */}
        <div className="bg-white rounded-2xl border border-[#E6E1D8] p-6 sm:p-10 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#E97520]/30 flex items-center justify-center text-[#E97520]">
              <Utensils className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242423] font-serif-editorial">
              How We Develop Our Recipes
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#3F3C38] leading-relaxed">
            Recipes published by Noakhali Kitchen are developed through
            research, traditional cooking knowledge, and references from
            established culinary sources. We draw inspiration from Bengali
            and South Asian food traditions and aim to present useful
            ingredient information, preparation steps, and cooking guidance
            in a clear and approachable way.
          </p>

          <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
            Cooking methods, ingredients, and results can vary depending on
            equipment, ingredient brands, and individual preparation. Readers
            should use the instructions as practical guidance and make
            adjustments appropriate to their own kitchens.
          </p>
        </div>

        {/* Editorial Principles */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242423] font-serif-editorial">
              Our Editorial Principles
            </h2>
            <p className="text-sm text-[#77736D] mt-2 max-w-2xl mx-auto">
              The principles that guide the food information and resources
              we publish.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl border border-[#E6E1D8] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#2D7A52]/30 flex items-center justify-center text-[#2D7A52]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#30302F]">
                1. Halal-Conscious Ingredient Guidance
              </h3>
              <p className="text-xs text-[#77736D] leading-relaxed">
                We aim to help readers understand ingredients and common
                questions about food additives, animal-derived ingredients,
                flavorings, and food labels. Product formulations and
                certification status can vary, so readers should check
                current packaging and reliable halal certification information
                when needed. Our content is not a substitute for product
                certification.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E6E1D8] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#E97520]/30 flex items-center justify-center text-[#E97520]">
                <Utensils className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#30302F]">
                2. Research-Led Recipe Development
              </h3>
              <p className="text-xs text-[#77736D] leading-relaxed">
                Our recipes draw on research, traditional cooking knowledge,
                and culinary references. We aim to provide understandable
                ingredient lists, preparation instructions, and useful
                context for home cooks.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E6E1D8] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#E7A52B]/30 flex items-center justify-center text-[#E7A52B]">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#30302F]">
                3. Respect for Culinary Heritage
              </h3>
              <p className="text-xs text-[#77736D] leading-relaxed">
                We explore Bengali and South Asian food traditions, regional
                specialties, ingredients, and cooking techniques while
                recognizing the cultural knowledge behind these dishes.
              </p>
            </div>

            <div className="p-6 bg-white rounded-xl border border-[#E6E1D8] space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#30302F]/30 flex items-center justify-center text-[#30302F]">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#30302F]">
                4. Useful and Transparent Information
              </h3>
              <p className="text-xs text-[#77736D] leading-relaxed">
                We aim to make our content clear, practical, and useful.
                We welcome reader questions, feedback, and corrections so
                that information can be reviewed and improved.
              </p>
            </div>
          </div>
        </div>

        {/* What Readers Can Explore */}
        <div className="bg-white rounded-xl border border-[#E6E1D8] p-6 sm:p-10 space-y-4">
          <h2 className="text-2xl font-bold text-[#242423] font-serif-editorial text-center">
            Explore Noakhali Kitchen
          </h2>

          <p className="text-sm text-[#55514B] leading-relaxed text-center max-w-3xl mx-auto">
            Noakhali Kitchen brings together recipe collections, Watch & Cook
            videos, cooking guides, food culture articles, halal ingredient
            resources, and practical kitchen tools. Our aim is to give readers
            more ways to learn about food, explore regional dishes, and build
            confidence in their own cooking.
          </p>
        </div>

        {/* Contact and Feedback */}
        <div className="bg-[#242423] text-white rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md border border-[#3A3835]">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-[#E7A52B]">
              WE WELCOME YOUR FEEDBACK
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold font-serif-editorial">
              Have a Question or Suggestion?
            </h3>

            <p className="text-xs sm:text-sm text-[#C5C0B7] max-w-lg leading-relaxed">
              Have a question about a recipe, an ingredient, a cooking guide,
              or a regional dish? We welcome reader questions, suggestions,
              and corrections.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="mailto:support@noakhalikitchen.com?subject=Noakhali%20Kitchen%20Feedback"
              className="px-5 py-3 rounded-lg text-xs font-bold bg-[#33312E] hover:bg-[#3D3A36] text-[#E6E1D8] border border-[#524E48] transition-all flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-[#E7A52B]" />
              <span>support@noakhalikitchen.com</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate("/contact")}
              className="px-5 py-3 rounded-lg text-xs font-bold bg-[#E97520] hover:bg-[#D75D17] text-white transition-all flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <span>Contact &amp; Feedback Form</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
