import type { Metadata } from "next";
import Link from "next/link";
import { PolicyDocument, PolicySection } from "@/components/policy-document";
import { brand } from "@/lib/brand";
import { policiesUpdated } from "@/lib/policies";

export const metadata: Metadata = {
  title: "Privacy Policy | Nice Soaps",
  description:
    "How Nice Soaps collects, uses and protects your personal information when you order soap, book a class, join The Gold Club or use this site — in line with Kenya's Data Protection Act, 2019.",
  alternates: { canonical: "/policies/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocument
      title="Privacy policy"
      description="What details we collect, why we collect them, and how to ask for a copy, correction or deletion."
      lastUpdated={policiesUpdated}
    >
      <PolicySection title="Who we are">
        <p>
          Nice Soaps is a handmade soap and personal-care business based in {brand.city},{" "}
          {brand.country}, also offering soap-making training. For the purposes of Kenya&rsquo;s
          Data Protection Act, 2019, Nice Soaps is the data controller for the personal
          information described in this policy.
        </p>
        <p>
          You can reach us about anything in this policy on WhatsApp at{" "}
          <a
            href={brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="link-gold"
          >
            {brand.whatsappNumber}
          </a>{" "}
          or through our{" "}
          <Link href="/contact" className="link-gold">
            contact page
          </Link>
          .
        </p>
      </PolicySection>

      <PolicySection title="What we collect">
        <p>
          We only collect what you choose to share with us or what is needed to run this site:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-body/85">Order and enquiry details</strong> — your name,
            phone number, email address, delivery area or address, the products you order, gift
            note wording, and any messages you send us on WhatsApp or through the contact page.
          </li>
          <li>
            <strong className="text-body/85">Training details</strong> — your name, contact
            details, preferred class date, experience level and any notes you share when
            enrolling.
          </li>
          <li>
            <strong className="text-body/85">Gold Club and newsletter details</strong> — your
            name, email address and, optionally, your phone number when you ask to join.
          </li>
          <li>
            <strong className="text-body/85">Your bag</strong> — the items you add to your bag
            are stored in your own browser&rsquo;s local storage so they are still there when you
            return. See our{" "}
            <Link href="/policies/cookies" className="link-gold">
              cookie and browser storage policy
            </Link>
            .
          </li>
        </ul>
        <p>
          We do not ask you to create an account and we do not collect payment card or mobile
          money details through this website. Payment is arranged with you directly when you
          order or enrol.
        </p>
      </PolicySection>

      <PolicySection title="How we use your information">
        <ul className="list-disc space-y-2 pl-5">
          <li>To answer questions, prepare quotes and recommend products or classes.</li>
          <li>
            To confirm, pack, arrange delivery for and follow up on your order, and to send order
            confirmations and updates by SMS or email.
          </li>
          <li>To arrange your place, payment and joining details for a class or course.</li>
          <li>
            To administer The Gold Club — points, referral rewards and early access notes — and
            to send occasional updates about products and classes where you have agreed to
            receive them.
          </li>
          <li>To keep basic business records and resolve any complaints or returns.</li>
        </ul>
        <p>
          We do not sell your personal information, and we do not send marketing messages unless
          you have opted in. You can unsubscribe from Gold Club or newsletter messages at any
          time by replying to us or using the unsubscribe link in an email.
        </p>
      </PolicySection>

      <PolicySection title="Our lawful basis">
        <p>
          Under the Data Protection Act, 2019, we rely on:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-body/85">Performance of a contract</strong> — to process and
            deliver your order or arrange your training place.
          </li>
          <li>
            <strong className="text-body/85">Consent</strong> — for Gold Club and newsletter
            messages and any optional details you choose to share with us. You can withdraw
            consent at any time.
          </li>
          <li>
            <strong className="text-body/85">Legitimate interests</strong> — to respond to
            enquiries, keep our records accurate and improve our products and service, in ways
            that do not override your rights.
          </li>
          <li>
            <strong className="text-body/85">Legal obligations</strong> — where we are required
            to keep or disclose records under Kenyan law.
          </li>
        </ul>
      </PolicySection>

      <PolicySection title="Who we share it with">
        <p>
          We share personal information only where needed to serve you:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Delivery partners and couriers, so your order can reach the area you gave us.
          </li>
          <li>
            SMS, email and messaging providers used to send order updates and, where you have
            opted in, Gold Club and newsletter messages.
          </li>
          <li>
            Professional advisers and service providers who help us run the business, under
            appropriate confidentiality.
          </li>
        </ul>
        <p>
          When you message us on WhatsApp or open WhatsApp from this site, WhatsApp processes
          your information under its own terms and privacy policy. We do not control WhatsApp.
        </p>
      </PolicySection>

      <PolicySection title="How long we keep it">
        <p>
          We keep order, training and club records only for as long as needed for the purpose
          they were collected, to deal with any follow-up or return, and to meet legal or
          accounting requirements. When information is no longer needed, we delete it or
          anonymise it.
        </p>
      </PolicySection>

      <PolicySection title="How we protect it">
        <p>
          We use reasonable technical and organisational safeguards, such as restricting
          access to order records to people who need them to serve you. Please remember that no
          method of sending information over the internet or through third-party messaging
          services is completely secure, so we cannot guarantee the security of information
          while it is being transmitted.
        </p>
      </PolicySection>

      <PolicySection title="Your rights">
        <p>
          Subject to the Data Protection Act, 2019, you have the right to:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Ask for a copy of the personal information we hold about you.</li>
          <li>Ask us to correct information that is inaccurate or incomplete.</li>
          <li>Ask us to delete information we no longer have a lawful reason to keep.</li>
          <li>Object to, or ask us to restrict, certain processing.</li>
          <li>Withdraw your consent at any time, without affecting processing already carried out.</li>
          <li>
            Complain to the Office of the Data Protection Commissioner in Kenya.
          </li>
        </ul>
        <p>
          To exercise any of these rights, message us on WhatsApp at {brand.whatsappNumber} or
          use our{" "}
          <Link href="/contact" className="link-gold">
            contact page
          </Link>
          . We may ask you to confirm your identity before acting on a request.
        </p>
      </PolicySection>

      <PolicySection title="Children">
        <p>
          This site is intended for adults. We do not knowingly collect personal information
          from children. If a young person wants to order or attend a class, an order or
          enrolment should be made by a parent or guardian.
        </p>
      </PolicySection>

      <PolicySection title="Changes to this policy">
        <p>
          If we change how we handle personal information, we will update this page and the
          &ldquo;last updated&rdquo; date above. We encourage you to check it when you return.
        </p>
      </PolicySection>
    </PolicyDocument>
  );
}
