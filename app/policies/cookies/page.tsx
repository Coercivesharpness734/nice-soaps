import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocument, PolicySection } from "@/components/policy-document";
import { brand } from "@/lib/brand";
import { policiesUpdated } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Cookie Policy | Nice Soaps",
  description:
    "How this Nice Soaps website uses cookies and browser storage — what we keep, what we do not use, and how to clear it.",
  alternates: { canonical: "/policies/cookies" },
};

export default function CookiePolicyPage() {
  return (
    <PolicyDocument
      title="Cookies & browser storage"
      description="How this site uses your browser's local storage to remember your bag, and the trackers it does not use."
      lastUpdated={policiesUpdated}
    >
      <PolicySection title="What cookies and local storage are">
        <p>
          Cookies are small text files that a website can place on your device. Browser local
          storage is a similar technology that lets a website remember information on your
          device between visits. Neither is used to identify you by name on this site.
        </p>
      </PolicySection>

      <PolicySection title="What this site stores">
        <p>
          Nice Soaps does not use advertising cookies, analytics cookies or cross-site tracking
          pixels on this website. The only thing we store in your browser is your shopping bag:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-body/85">Local storage key:</strong>{" "}
            <code className="rounded border border-line bg-[#101010] px-1.5 py-0.5 text-[12.5px] text-ivory">
              nice-soaps.cart.v1
            </code>
          </li>
          <li>
            <strong className="text-body/85">What it holds:</strong> the soap bars you have
            added to your bag, their quantities and prices, so your bag is still there if you
            come back later.
          </li>
          <li>
            <strong className="text-body/85">Where it goes:</strong> it stays on your device. It
            is only used to build the order message when you choose to order on WhatsApp or
            send your order in chat.
          </li>
        </ul>
        <p>
          Because this storage is needed to remember your bag, it is set when you add your first
          item. It does not track you across other websites.
        </p>
      </PolicySection>

      <PolicySection title="On-site chat">
        <p>
          The chat panel on this site runs in your browser. Messages you type into it are held
          only for the current page session and are not saved to cookies or local storage. They
          are cleared when you reload the page or close the tab.
        </p>
      </PolicySection>

      <PolicySection title="Third-party services">
        <p>
          This site does not embed third-party advertising, analytics or social media tracking.
          When you tap a WhatsApp link, WhatsApp opens and handles your message under its own
          terms and privacy policy. That service may set its own cookies once you leave our
          site.
        </p>
      </PolicySection>

      <PolicySection title="Managing your storage">
        <p>
          You can clear cookies and site data at any time in your browser settings — usually
          under Privacy or Site settings. Clearing site data for this site will empty your bag
          on this device. If you block local storage, you can still browse the site, but your
          bag may not be remembered between visits.
        </p>
        <p>
          For more about how we handle personal information, read our{" "}
          <Link href="/policies/privacy" className="link-gold">
            privacy policy
          </Link>
          . Questions? Message us on WhatsApp at {brand.whatsappNumber} or use our{" "}
          <Link href="/contact" className="link-gold">
            contact page
          </Link>
          .
        </p>
      </PolicySection>
    </PolicyDocument>
  );
}
