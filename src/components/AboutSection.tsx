import React from "react";
import { CheckCircle2, Utensils, Heart, ShieldCheck } from "lucide-react";
import { IMAGES } from "../data/assets";

interface AboutSectionProps {
  onNavigate?: (route: string) => void;
  className?: string;
  isStandalonePage?: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onNavigate,
  className = "",
  isStandalonePage = false,
}) => {
  return (
    <section
      id="about-section"
      className={`py-12 sm:py-16 md:py-20 bg-white border-b border-[#E6E1D8] ${className}`}
      aria-labelledby="about-heading"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="order-1 lg:col-span-7 space-y-5 text-left">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src={IMAGES.logoFull}
                alt="Noakhali Kitchen logo"
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-full object-contain bg-white border border-[#E6E1D8] shadow-xs"
                referrerPolicy="no-referrer"
              />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E6E1D8] text-xs font-bold text-[#E97520] tracking-wider uppercase font-subheading">
                <ShieldCheck className="w-4 h-4 text-[#2D7A52]" />
                {isStandalonePage
                  ? "INDEPENDENT PUBLICATION • HALAL FOOD CULTURE"
                  : "BENGALI FOOD • HALAL COOKING"}
              </div>
            </div>

            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-bold text-[#242423] font-serif-editorial leading-[1.18] tracking-tight"
            >
              {isStandalonePage
                ? "Celebrating Bengali Heritage Through Halal Food"
                : "Authentic Bengali & South Asian Food, Shared With Care"}
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#3F3C38] leading-relaxed">
              {isStandalonePage ? (
                <>
                  <p>
                    Welcome to <strong>Noakhali Kitchen</strong>, an independent
                    food and culinary heritage publication sharing halal-conscious
                    recipes, cooking knowledge, and food culture. Inspired by the
                    culinary traditions of Noakhali in southeastern Bangladesh and
                    the wider Bengali and South Asian region, we celebrate the
                    flavors, ingredients, and cooking traditions that bring people
                    together.
                  </p>
                  <p className="text-[#55514B]">
                    Our recipes are developed through research, traditional
                    cooking knowledge, and references from established culinary
                    sources. We aim to make cooking information approachable by
                    providing ingredient lists, preparation steps, practical
                    guidance, and helpful context for home cooks.
                  </p>
                  <p className="text-[#55514B]">
                    From festive rice dishes and regional specialties to everyday
                    meals and street-food favorites, our goal is to make Bengali
                    and South Asian food traditions easier to explore while
                    encouraging thoughtful ingredient choices and halal-conscious
                    cooking.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Welcome to <strong>Noakhali Kitchen</strong>, a place to
                    explore Bengali and South Asian recipes, cooking ideas, and
                    food traditions. Inspired by Noakhali in southeastern
                    Bangladesh, we share dishes and culinary knowledge from
                    across the region.
                  </p>
                  <p className="text-[#55514B]">
                    Explore regional favorites, everyday meals, festive dishes,
                    and street-food inspiration, with practical cooking
                    information for home cooks.
                  </p>
                  <p className="text-[#55514B]">
                    We also share halal-conscious ingredient guidance to help
                    readers make informed choices. Always check product
                    packaging and reliable certification information for
                    individual ingredients.
                  </p>
                </>
              )}
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-[#242423]">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2D7A52] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#242423]">
                    {isStandalonePage ? "Halal-Conscious Guidance" : "Thoughtful Ingredient Choices"}
                  </span>
                  <span className="text-[11px] text-[#77736D]">
                    Ingredient awareness and guidance for Muslim home cooks
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2D7A52] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#242423]">
                    {isStandalonePage ? "Research-Led Recipes" : "Cooking Knowledge"}
                  </span>
                  <span className="text-[11px] text-[#77736D]">
                    {isStandalonePage
                      ? "Developed using research, cooking knowledge, and references"
                      : "Helpful ideas and information for home cooking"}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2D7A52] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#242423]">
                    Regional Food Heritage
                  </span>
                  <span className="text-[11px] text-[#77736D]">
                    Exploring Bengali and South Asian culinary traditions
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2D7A52] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#242423]">
                    {isStandalonePage ? "Practical Cooking Resources" : "Recipes & Food Inspiration"}
                  </span>
                  <span className="text-[11px] text-[#77736D]">
                    Recipes, videos, ingredient guides, and kitchen knowledge
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate("/recipes")}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#30302F] hover:bg-[#242423] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                >
                  <Utensils className="w-4 h-4 text-[#E7A52B]" />
                  Explore Recipes
                </button>
              )}

              {onNavigate && !isStandalonePage && (
                <button
                  type="button"
                  onClick={() => onNavigate("/about")}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#30302F]/30 hover:border-[#30302F] text-[#30302F] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer bg-white"
                >
                  <Heart className="w-4 h-4 text-[#E97520]" />
                  Our Story
                </button>
              )}
            </div>
          </div>

          <div className="order-2 lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[460px] lg:max-w-[490px] mx-auto">
              <img
                src={isStandalonePage ? "/noakhali-kitchen-about-hijabi.webp" : (IMAGES.chefLadyBoss || "/chef_madam.jpg")}
                alt={isStandalonePage ? "Woman wearing a modest hijab preparing ingredients in a home kitchen" : "Culinary inspiration featured by Noakhali Kitchen"}
                className="w-full h-auto block rounded-2xl border border-[#E6E1D8] shadow-xl"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};