import React, { useState, useEffect } from "react";
import { updatePageSeo } from "../utils/seoHead";

interface LegalViewProps {
  initialTab?: "privacy" | "terms" | "affiliate";
}

export const LegalView: React.FC<LegalViewProps> = ({ initialTab = "privacy" }) => {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms" | "affiliate">(
    initialTab
  );

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    let title = "Privacy Policy | Noakhali Kitchen";
    let description =
      "Learn how Noakhali Kitchen handles newsletter signup information, approximate location, browser storage, and third-party services.";
    let canonicalUrl = "https://www.noakhalikitchen.com/privacy";

    if (activeTab === "terms") {
      title = "Terms of Service | Noakhali Kitchen";
      description =
        "Review the terms governing the use of Noakhali Kitchen, including content limitations, halal-conscious guidance, intellectual property, and third-party services.";
      canonicalUrl = "https://www.noakhalikitchen.com/terms";
    } else if (activeTab === "affiliate") {
      title = "Affiliate Disclosure & Transparency Policy | Noakhali Kitchen";
      description =
        "Learn about Noakhali Kitchen's Amazon Associates participation, affiliate links, and research-based product recommendations.";
      canonicalUrl = "https://www.noakhalikitchen.com/affiliate-disclosure";
    }

    const cleanup = updatePageSeo({
      title,
      description,
      canonicalUrl,
      ogType: "website",
    });

    return cleanup;
  }, [activeTab]);

  const handleTabChange = (tab: "privacy" | "terms" | "affiliate") => {
    setActiveTab(tab);
    try {
      const targetPath =
        tab === "privacy" ? "/privacy" : tab === "terms" ? "/terms" : "/affiliate-disclosure";
      window.history.pushState({}, "", targetPath);
    } catch {}
  };

  return (
    <div className="w-full bg-[#FAF9F6] py-10 sm:py-16">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex border-b border-[#E6E1D8] gap-4 text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => handleTabChange("privacy")}
            className={`pb-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "privacy"
                ? "border-[#E97520] text-[#E97520]"
                : "border-transparent text-[#77736D] hover:text-[#30302F]"
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => handleTabChange("terms")}
            className={`pb-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "terms"
                ? "border-[#E97520] text-[#E97520]"
                : "border-transparent text-[#77736D] hover:text-[#30302F]"
            }`}
          >
            Terms of Service
          </button>
          <button
            onClick={() => handleTabChange("affiliate")}
            className={`pb-3 border-b-2 transition-colors cursor-pointer ${
              activeTab === "affiliate"
                ? "border-[#E97520] text-[#E97520]"
                : "border-transparent text-[#77736D] hover:text-[#30302F]"
            }`}
          >
            Affiliate Disclosure
          </button>
        </div>

        <div className="bg-white rounded-xl border border-[#E6E1D8] p-6 sm:p-10 text-xs sm:text-sm text-[#3F3C38] leading-relaxed space-y-6 shadow-xs">
          {activeTab === "privacy" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#242423] font-serif-editorial">
                Privacy Policy
              </h1>
              <p className="text-[#8A857E] text-xs">
                Last updated: December 9, 2026
              </p>

              <p>
                Noakhali Kitchen is an independent Halal food and culinary heritage
                publication. This policy explains the information that may be
                processed when you visit or interact with our website.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                1. Information We Receive
              </h2>
              <p>
                Depending on how you use the website, information may include an
                email address submitted through our Weekly Halal Table signup form,
                approximate visitor location used by our Prayer Times feature,
                and technical information processed by our hosting and website
                service providers.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                2. Browser Storage and Preferences
              </h2>
              <p>
                Noakhali Kitchen uses browser storage, including local storage,
                for features such as saved recipes, recipe collections, ratings,
                theme preferences, prayer-time settings, and selected locations.
                This information is generally stored in your browser or on your
                device rather than in a Noakhali Kitchen user account. Clearing
                browser storage may remove these saved preferences and items.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                3. Newsletter Signup Requests
              </h2>
              <p>
                When you submit your email through the Weekly Halal Table form,
                the email address and related submission information are sent
                to Web3Forms for delivery and review as a signup request.
                The form currently collects expressions of interest; submitting
                it does not by itself guarantee enrollment in an automated,
                recurring newsletter.
              </p>
              <p>
                You may contact us to request that your signup information no
                longer be used for newsletter-related purposes or to request
                removal of information under our control. Web3Forms may process
                and retain submission information under its own policies.
                Please review the provider's privacy information for details
                about its handling of submitted data.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                4. Approximate Location and Prayer Times
              </h2>
              <p>
                Our Prayer Times feature may use approximate visitor location
                information made available by Cloudflare, such as city, region,
                country, approximate coordinates, and time zone. This helps
                display relevant local prayer times. The feature can save a
                selected location in your browser so it can be used again on a
                later visit.
              </p>
              <p>
                This feature uses approximate network-based location information;
                it is not a claim that Noakhali Kitchen receives your precise
                GPS location. You can select a different location in the Prayer
                Times feature or clear the relevant browser storage.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                5. Third-Party Services and Embedded Content
              </h2>
              <p>
                Our website uses third-party services to operate or provide
                features. These may include Cloudflare for hosting and
                approximate visitor-location information, Web3Forms for
                newsletter signup submissions, YouTube for embedded videos,
                and Amazon for affiliate product links. When you interact with
                third-party content or services, those providers may receive
                information through your browser and process it under their
                respective privacy policies.
              </p>
              <p>
                Google Tag Manager code is present on the website. During our
                review, the Tags section of the workspace we inspected appeared
                empty. Website configurations and third-party tags can change,
                so this observation should not be understood as a guarantee
                that no third-party tracking will ever be configured.
              </p>
              <p>
                We did not identify direct Google Analytics or Google AdSense
                implementation in the website files reviewed for this policy.
                If advertising or additional analytics services are introduced,
                this policy should be updated to describe them.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                6. Cookies and Similar Technologies
              </h2>
              <p>
                Our hosting provider and third-party services may use cookies
                or similar technologies for essential functionality, security,
                embedded media, or services you choose to access. The use of
                such technologies by third parties is governed by their own
                policies and settings.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                7. Information Sharing and Security
              </h2>
              <p>
                We do not sell email addresses submitted through our signup
                form. Information may be processed by service providers when
                necessary to deliver website features, maintain the site, or
                handle a submission. We use reasonable efforts to protect
                information under our control, but no internet transmission
                or storage method can be guaranteed completely secure.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                8. Your Choices and Requests
              </h2>
              <p>
                You can manage browser storage through your browser settings,
                choose a different Prayer Times location, and avoid using
                embedded third-party content. For questions or requests about
                information submitted directly to Noakhali Kitchen, contact
                us at{" "}
                <a
                  href="mailto:support@noakhalikitchen.com?subject=Privacy%20and%20Data%20Inquiry"
                  className="text-[#E97520] hover:underline font-semibold"
                >
                  support@noakhalikitchen.com
                </a>.
                Requests concerning information held by third-party providers
                may need to be directed to those providers.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                9. Children's Privacy
              </h2>
              <p>
                Our website is intended for a general audience and is not
                designed to knowingly collect personal information from
                children through a dedicated child-directed service. If you
                believe a child has submitted personal information to us,
                please contact us.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                10. Changes to This Policy
              </h2>
              <p>
                We may update this policy when website features, service
                providers, or our information practices change. The latest
                revision date will appear at the top of this page.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                11. Contact
              </h2>
              <p>
                For privacy questions, contact{" "}
                <a
                  href="mailto:support@noakhalikitchen.com"
                  className="text-[#E97520] hover:underline font-semibold"
                >
                  support@noakhalikitchen.com
                </a>.
              </p>
            </div>
          )}

          {activeTab === "terms" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#242423] font-serif-editorial">
                Terms of Service
              </h1>
              <p className="text-[#8A857E] text-xs">
                Last updated: December 9, 2026
              </p>

              <p>
                These terms apply to your access to and use of the Noakhali
                Kitchen website. By using the website, you agree to these
                terms. If you do not agree, please discontinue use.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                1. Website Content and Purpose
              </h2>
              <p>
                Noakhali Kitchen is an independent publication sharing
                research-based recipes, cooking information, culinary
                heritage, ingredient guidance, videos, food resources,
                and directory information. Content is provided for general
                informational and educational purposes.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                2. Recipe and Food Safety Information
              </h2>
              <p>
                Recipes and cooking guidance are informational. Results may
                vary depending on ingredients, equipment, preparation methods,
                and individual circumstances. You are responsible for using
                safe food-handling, storage, cooking, and temperature practices.
                Consider food allergies, dietary needs, and ingredient
                substitutions before preparing or consuming a recipe.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                3. Halal-Conscious Information Disclaimer
              </h2>
              <p>
                We aim to provide halal-conscious ingredient guidance and
                culinary information. Noakhali Kitchen is not a halal
                certification body and does not independently certify every
                ingredient, product, restaurant, butcher, or establishment
                mentioned on the website. Product formulations, suppliers,
                certification status, restaurant ownership, and preparation
                practices can change.
              </p>
              <p>
                Readers should check current packaging, reliable certification
                information, and relevant details directly with manufacturers,
                certifying organizations, or establishments when personal
                verification is important. Website listings and descriptions
                are informational and are not a guarantee of halal status.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                4. Product Information and Recommendations
              </h2>
              <p>
                Product recommendations are research-based and may draw on
                available product descriptions, specifications, intended uses,
                and relevance to the recipes and cooking techniques featured
                on this website. Unless explicitly stated otherwise, we do not
                claim to have personally purchased, used, tested, or
                independently verified recommended products. Product
                information may change, and readers should confirm current
                details with the seller or manufacturer before purchasing.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                5. Intellectual Property
              </h2>
              <p>
                Unless otherwise indicated, website text, original editorial
                materials, design elements, and other content are owned by
                Noakhali Kitchen or used with permission. You may access and
                use the content for personal, non-commercial purposes.
                Reproduction, redistribution, or commercial use of website
                content without appropriate permission is not allowed,
                except where permitted by applicable law.
              </p>
              <p>
                Third-party names, trademarks, photographs, videos, and
                materials remain the property of their respective owners.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                6. Third-Party Websites and Services
              </h2>
              <p>
                The website may link to or incorporate services provided by
                third parties, including video platforms, product retailers,
                and external directories. We do not control those services
                or their content, policies, availability, or practices.
                Accessing them is at your discretion and subject to their
                applicable terms.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                7. Affiliate Relationships
              </h2>
              <p>
                Some links may be affiliate links. Noakhali Kitchen may earn
                a commission when you make a qualifying purchase through
                those links, at no additional cost to you. Affiliate
                relationships are explained in our Affiliate Disclosure.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                8. Website Availability and Changes
              </h2>
              <p>
                We may update, modify, suspend, or discontinue website
                features or content at any time. We do not guarantee
                uninterrupted availability, error-free operation, or that
                all information will remain current.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                9. Disclaimer and Limitation
              </h2>
              <p>
                The website and its content are provided on an "as is" and
                "as available" basis, without guarantees of completeness,
                accuracy, availability, or suitability for a particular
                purpose. To the extent permitted by applicable law,
                Noakhali Kitchen disclaims liability for losses arising
                from reliance on website information or use of third-party
                services. Nothing in these terms excludes rights or
                liabilities that cannot lawfully be excluded.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                10. Changes to These Terms
              </h2>
              <p>
                We may revise these terms as the website develops. Continued
                use of the website after updated terms are published
                constitutes acceptance of the revised terms to the extent
                permitted by applicable law.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                11. Contact
              </h2>
              <p>
                Questions about these terms may be sent to{" "}
                <a
                  href="mailto:support@noakhalikitchen.com"
                  className="text-[#E97520] hover:underline font-semibold"
                >
                  support@noakhalikitchen.com
                </a>.
              </p>
            </div>
          )}

          {activeTab === "affiliate" && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#242423] font-serif-editorial">
                Affiliate Disclosure &amp; Transparency
              </h1>
              <p className="text-[#8A857E] text-xs">
                Last updated: December 9, 2026
              </p>

              <div className="p-4 bg-[#FAF9F6] rounded-lg border border-[#E6E1D8] font-medium text-[#30302F]">
                "As an Amazon Associate I earn from qualifying purchases."
              </div>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                How Affiliate Links Work
              </h2>
              <p>
                Some links on Noakhali Kitchen, particularly in kitchen tools
                and ingredient guides, may be affiliate links. If you click
                an affiliate link and make a qualifying purchase, we may
                receive a commission from the merchant at no additional
                cost to you.
              </p>
              <p>
                Affiliate links help support the operation and development
                of this independent publication. The presence of an
                affiliate relationship does not change the price you pay
                through the link.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                Our Research-Based Product Approach
              </h2>
              <p>
                Noakhali Kitchen's product recommendations are research-based.
                We consider available product descriptions, specifications,
                intended uses, and relevance to the recipes and cooking
                techniques featured on this website. Our product information
                is intended to help readers understand potential uses and
                considerations.
              </p>
              <p>
                Unless explicitly stated otherwise, we do not claim to have
                personally purchased, used, tested, or independently verified
                the products we discuss. Recommendations reflect our
                editorial assessment of potential usefulness, not a
                guarantee of performance, quality, safety, or suitability.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                Product Details and Purchases
              </h2>
              <p>
                Product prices, availability, specifications, ingredients,
                and seller information may change without notice. Please
                confirm current details directly with the retailer or
                manufacturer before purchasing. Purchases made through
                third-party retailers are subject to their own terms,
                policies, and customer-service processes.
              </p>

              <h2 className="text-base font-bold text-[#30302F] pt-2">
                Questions
              </h2>
              <p>
                For questions about this disclosure, contact{" "}
                <a
                  href="mailto:support@noakhalikitchen.com"
                  className="text-[#E97520] hover:underline font-semibold"
                >
                  support@noakhalikitchen.com
                </a>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
