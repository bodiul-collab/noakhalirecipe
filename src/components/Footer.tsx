import React, { useState } from "react";
import { Utensils, Send, CheckCircle2, ShieldCheck, Mail, Copy, Check, AlertCircle, Youtube, Facebook } from "lucide-react";
import { NoakhaliLogo } from "./NoakhaliLogo";

interface FooterProps {
  onNavigate: (route: string) => void;
}

const PinterestIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
  </svg>
);

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeSuccessMsg, setSubscribeSuccessMsg] = useState<string | null>(null);
  const [subscribeErrorMsg, setSubscribeErrorMsg] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const contactEmail = "support@noakhalikitchen.com";
  const web3FormsAccessKey = "fa330ffe-3dee-46a9-834a-f312bd21b10b";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(contactEmail);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = contactEmail;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2500);
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsSubscribing(true);
    setSubscribeErrorMsg(null);
    setSubscribeSuccessMsg(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsAccessKey,
          subscriber_email: email,
          email: email,
          subject: "New Weekly Halal Table Signup",
          from_name: "Weekly Halal Table Newsletter",
          message: `New Weekly Halal Table newsletter subscription from subscriber email: ${email}`,
        }),
      });

      const data = await response.json();

      if (response.status === 200 && data.success) {
        setSubscribed(true);
        setSubscribeSuccessMsg(
          data.message || "Thank you! Welcome to the Weekly Halal Table family."
        );
        setEmail("");
      } else {
        setSubscribeErrorMsg(
          data.message ||
            `Subscription failed (Status ${response.status}). Please try again.`
        );
      }
    } catch (err: any) {
      setSubscribeErrorMsg(
        err?.message || "Network error. Please check your connection and try again."
      );
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="w-full bg-[#30302F] text-[#F3F2EE] pt-14 pb-10 border-t border-[#242423] print:hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-12">
          {/* Column 1: Brand & Mission */}
          <div className="lg:col-span-1 space-y-4">
            <div className="inline-block p-2 rounded-xl bg-white shadow-xs">
              <NoakhaliLogo size="sm" />
            </div>

            <p className="text-xs text-[#E6E1D8] leading-relaxed">
              Authentic Halal recipes, trusted food guidance, regional culinary heritage,
              and modern cooking guides for the Halal kitchen.
            </p>

            <div className="flex items-center gap-2 text-[11px] text-[#E7A52B] pt-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Strictly 100% Pork-Free Recipes</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=61594626825993"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1877F2]/15 hover:bg-[#1877F2]/25 text-[#70A5F9] hover:text-white border border-[#1877F2]/30 transition-all text-xs font-semibold group shadow-xs"
                title="Follow Noakhali Kitchen on Facebook"
              >
                <Facebook className="w-4 h-4 text-[#1877F2] group-hover:scale-110 transition-transform" />
                <span>Facebook</span>
              </a>
              <a
                href="https://youtube.com/@noakhalikitchen-d6r?si=YuWX6F5eY9gDY7IR"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FF0000]/15 hover:bg-[#FF0000]/25 text-[#FF6B6B] hover:text-white border border-[#FF0000]/30 transition-all text-xs font-semibold group shadow-xs"
                title="Watch Noakhali Kitchen on YouTube"
              >
                <Youtube className="w-4 h-4 text-[#FF0000] group-hover:scale-110 transition-transform" />
                <span>YouTube</span>
              </a>
              <a
                href="https://www.pinterest.com/noakhalikitchen/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#E60023]/15 hover:bg-[#E60023]/25 text-[#FF6B6B] hover:text-white border border-[#E60023]/30 transition-all text-xs font-semibold group shadow-xs"
                title="Follow Noakhali Kitchen on Pinterest"
              >
                <PinterestIcon className="w-4 h-4 text-[#E60023] group-hover:scale-110 transition-transform" />
                <span>Pinterest</span>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#242423] pb-2">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-[#E6E1D8]">
              <li>
                <a
                  href="/recipes"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/recipes");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  All Halal Recipes
                </a>
              </li>
              <li>
                <a
                  href="/category"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/category");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Recipe Categories
                </a>
              </li>
              <li>
                <a
                  href="/guides"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/guides");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Cooking Guides Hub
                </a>
              </li>
              <li>
                <a
                  href="/culture"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/culture");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Food Culture &amp; Heritage
                </a>
              </li>
              <li>
                <a
                  href="/pantry"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/pantry");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Halal Pantry &amp; Nutrition
                </a>
              </li>
              <li>
                <a
                  href="/prayer-times"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/prayer-times");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Prayer Times &amp; Qibla
                </a>
              </li>
              <li>
                <a
                  href="/prayer-times/cities"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/prayer-times/cities");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Worldwide Prayer City Directory
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Food Guides & Kitchen */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#242423] pb-2">
              Culinary Guides &amp; Tools
            </h4>
            <ul className="space-y-2 text-xs text-[#E6E1D8]">
              <li>
                <a
                  href="/guides"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/guides");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Mastery Cooking Guides
                </a>
              </li>
              <li>
                <a
                  href="/tools/equipment"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/tools/equipment");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Kitchen Equipment Guide
                </a>
              </li>
              <li>
                <a
                  href="/pantry"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/pantry");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Halal Pantry Standards
                </a>
              </li>
              <li>
                <a
                  href="/tools"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/tools");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Kitchen Tools &amp; Pantry Hub
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/blog");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Editorial Food Journal
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#242423] pb-2">
              Company
            </h4>
            <ul className="space-y-2 text-xs text-[#E6E1D8]">
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/about");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  About Noakhali Kitchen
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/contact");
                  }}
                  className="hover:text-[#E7A52B] transition-colors cursor-pointer text-left"
                >
                  Contact &amp; Feedback
                </a>
              </li>
              <li>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${contactEmail}?subject=Noakhali%20Kitchen%20Recipe%20Feedback`}
                    className="hover:text-[#E7A52B] transition-colors inline-flex items-center gap-1.5"
                    title="Send an email to support@noakhalikitchen.com"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#E7A52B]" />
                    <span>{contactEmail}</span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1 text-[#8A857E] hover:text-[#E7A52B] transition-colors cursor-pointer rounded"
                    title="Copy email address"
                  >
                    {emailCopied ? (
                      <Check className="w-3 h-3 text-[#2D7A52]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
                {emailCopied && (
                  <span className="text-[10px] text-[#2D7A52] block font-semibold">
                    Copied to clipboard!
                  </span>
                )}
              </li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61594626825993"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E7A52B] transition-colors inline-flex items-center gap-1.5"
                  title="Follow Noakhali Kitchen on Facebook"
                >
                  <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Facebook Page</span>
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com/@noakhalikitchen-d6r?si=YuWX6F5eY9gDY7IR"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E7A52B] transition-colors inline-flex items-center gap-1.5"
                  title="Visit Noakhali Kitchen on YouTube"
                >
                  <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
                  <span>YouTube Channel</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.pinterest.com/noakhalikitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E7A52B] transition-colors inline-flex items-center gap-1.5"
                  title="Follow Noakhali Kitchen on Pinterest"
                >
                  <PinterestIcon className="w-3.5 h-3.5 text-[#E60023]" />
                  <span>Pinterest Page</span>
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/privacy");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/terms");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/affiliate-disclosure"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigate("/affiliate-disclosure");
                  }}
                  className="hover:text-[#E7A52B] transition-colors"
                >
                  Affiliate Disclosure
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="/api/download-zip"
                  download="noakhali-kitchen-app.zip"
                  className="inline-flex items-center gap-1.5 text-xs text-[#E7A52B] hover:text-[#F8CD78] font-semibold transition-colors"
                >
                  Download Source (ZIP)
                </a>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#242423] pb-2">
              Weekly Halal Table
            </h4>
            <p className="text-xs text-[#E6E1D8]">
              Get fresh Halal recipes, cooking tips, food guides, and verified community
              discoveries in your inbox.
            </p>

            {subscribed ? (
              <div className="space-y-2">
                <div className="flex items-start gap-2 p-2.5 rounded bg-[#242423] text-xs text-[#E7A52B] border border-[#2D7A52]/40">
                  <CheckCircle2 className="w-4 h-4 text-[#2D7A52] shrink-0 mt-0.5" />
                  <span className="leading-snug">{subscribeSuccessMsg || "Thank you! Welcome to the family."}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false);
                    setSubscribeSuccessMsg(null);
                    setSubscribeErrorMsg(null);
                  }}
                  className="text-[11px] text-[#A8A49E] hover:text-[#E7A52B] transition-colors underline cursor-pointer"
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex">
                  <input
                    type="email"
                    name="subscriber_email"
                    required
                    disabled={isSubscribing}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 text-xs bg-[#242423] border border-[#77736D]/40 rounded-l text-white placeholder-[#8A857E] focus:outline-none focus:border-[#E7A52B] disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={isSubscribing}
                    className="px-3.5 py-2 bg-[#E97520] hover:bg-[#D75D17] text-white text-xs font-bold uppercase tracking-wider rounded-r transition-colors cursor-pointer disabled:opacity-60 flex items-center justify-center min-w-[42px]"
                    title="Subscribe to Weekly Halal Table"
                  >
                    {isSubscribing ? (
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                {subscribeErrorMsg && (
                  <div className="p-2 rounded bg-[#3D2626] border border-[#DC2626]/50 text-[#FCA5A5] text-[11px] flex items-start gap-1.5 leading-snug">
                    <AlertCircle className="w-3.5 h-3.5 text-[#EF4444] shrink-0 mt-0.5" />
                    <span>{subscribeErrorMsg}</span>
                  </div>
                )}
                <span className="text-[10px] text-[#8A857E] block">
                  No spam. Unsubscribe anytime.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Affiliate and Legal Disclosures */}
        <div className="pt-8 border-t border-[#242423] space-y-3 text-[11px] text-[#8A857E] leading-relaxed">
          <p>
            <strong className="text-[#E6E1D8]">Amazon Affiliate Disclosure:</strong> As an
            Amazon Associate I earn from qualifying purchases. Some links on
            this website may be affiliate links; if you purchase through one of these links, we
            may earn a small commission at no additional cost to you. We only recommend kitchen
            tools, ingredients, and cookware that we thoroughly trust and use.
          </p>
          <p>
            <strong className="text-[#E6E1D8]">Halal Verification Disclaimer:</strong> For
            restaurant, butcher, and commercial food product Halal status, information is
            gathered from public certifications, community verification, and manufacturer
            statements. Always verify directly with the respective establishment or certifying
            body when strictly required.
          </p>
        </div>

        {/* Bottom Rights Line */}
        <div className="mt-8 pt-6 border-t border-[#242423] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A857E] gap-3">
          <span>&copy; {new Date().getFullYear()} Noakhali Kitchen. All rights reserved.</span>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="/privacy"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate("/privacy");
              }}
              className="hover:text-white transition-colors"
            >
              Privacy
            </a>
            <span>&bull;</span>
            <a
              href="/terms"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate("/terms");
              }}
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
            <span>&bull;</span>
            <a
              href="https://www.facebook.com/profile.php?id=61594626825993"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#70A5F9] transition-colors inline-flex items-center gap-1.5 text-white"
              title="Noakhali Kitchen on Facebook"
            >
              <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Facebook</span>
            </a>
            <span>&bull;</span>
            <a
              href="https://youtube.com/@noakhalikitchen-d6r?si=YuWX6F5eY9gDY7IR"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF4D4D] transition-colors inline-flex items-center gap-1.5 text-white"
              title="Noakhali Kitchen on YouTube"
            >
              <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
              <span>YouTube</span>
            </a>
            <span>&bull;</span>
            <a
              href="https://www.pinterest.com/noakhalikitchen/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF6B6B] transition-colors inline-flex items-center gap-1.5 text-white"
              title="Noakhali Kitchen on Pinterest"
            >
              <PinterestIcon className="w-3.5 h-3.5 text-[#E60023]" />
              <span>Pinterest</span>
            </a>
            <span>&bull;</span>
            <div className="flex items-center gap-1.5">
              <a
                href={`mailto:${contactEmail}?subject=Noakhali%20Kitchen%20Inquiry%20%26%20Feedback`}
                className="hover:text-[#E7A52B] transition-colors inline-flex items-center gap-1 text-white"
                title="Send email to support@noakhalikitchen.com"
              >
                <Mail className="w-3 h-3 text-[#E7A52B]" />
                <span>{contactEmail}</span>
              </a>
              <button
                onClick={handleCopyEmail}
                className="text-[#8A857E] hover:text-[#E7A52B] transition-colors cursor-pointer p-0.5"
                title="Copy email address"
              >
                {emailCopied ? (
                  <Check className="w-3 h-3 text-[#2D7A52]" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
