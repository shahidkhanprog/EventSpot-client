import React from "react";
import {
  FileText, CheckCircle, UserCheck, KeyRound, Layers, Building2, CalendarCheck,
  CreditCard, XCircle, Users, Store, Ban, Star, Copyright, Server, Scale,
  Gavel, UserX, RefreshCw, Globe, Mail,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import LegalPage from "../components/legal/LegalPage";
import { SITE } from "../constants/siteConfig";

/**
 * Terms & Conditions.
 * Content is kept in this file as structured data and rendered by the shared
 * LegalPage layout. It describes the platform as currently built: bookings are
 * requests confirmed by venue owners, listings are reviewed by administrators,
 * and EventSpot does not process payments.
 */
const sections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: CheckCircle,
    paragraphs: [
      "These Terms & Conditions (the \"Terms\") form a binding agreement between you and EventSpot (\"EventSpot\", \"we\", \"us\" or \"our\"). They apply whenever you visit, register for, or use the EventSpot website and its related services (the \"Platform\").",
      "By creating an account, submitting a booking request, listing a venue, or otherwise using the Platform, you confirm that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. If you do not agree, please do not use the Platform.",
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility",
    icon: UserCheck,
    paragraphs: [
      "You must be at least 18 years old and legally able to enter into a binding contract to create an account or make a booking. If you use the Platform on behalf of a business, you confirm that you are authorised to bind that business to these Terms.",
    ],
  },
  {
    id: "accounts",
    title: "Account Registration and Security",
    icon: KeyRound,
    paragraphs: [
      "To use most features of the Platform you must register an account as either a customer or a venue owner. You agree to provide accurate, current, and complete information, and to keep it up to date. We may require you to verify your email address before your account is activated.",
    ],
    points: [
      "You are responsible for keeping your password confidential and for all activity that takes place under your account.",
      "You must notify us promptly if you suspect unauthorised access to your account.",
      "You may not share your account, or create an account for someone else without their permission.",
      "We may rely on the contact details in your account when we communicate with you about your bookings or listings.",
    ],
  },
  {
    id: "services",
    title: "Platform Services",
    icon: Layers,
    paragraphs: [
      "EventSpot is an online platform that allows customers to discover event venues and submit booking requests, and allows venue owners to list venues and manage those requests. Administrators review venue listings and oversee the Platform.",
      "EventSpot is a technology platform and an intermediary. We do not own, operate, manage, or control any venue, and we are not a party to the agreement between a customer and a venue owner for the use of a venue.",
    ],
  },
  {
    id: "listings",
    title: "Venue Listings and Information",
    icon: Building2,
    paragraphs: [
      "Venue owners submit listings that may include descriptions, photographs, videos, locations, capacity, amenities, menu packages, and pricing. Listings are reviewed by EventSpot before they are published, and we may approve, reject, request changes to, or remove any listing at our discretion.",
      "A listing appearing on the Platform is not an endorsement or guarantee by EventSpot. Venue information is provided by venue owners, and although we take steps to review listings, we cannot guarantee that it is complete, accurate, or current. Customers should confirm important details, such as availability, capacity, facilities, and pricing, directly with the venue before the event.",
    ],
  },
  {
    id: "booking",
    title: "Booking Process",
    icon: CalendarCheck,
    paragraphs: [
      "To book a venue, a customer selects a venue, a menu package, an event date, and the number of guests, and submits a booking request. The estimated cost shown during booking is calculated from the pricing in the venue listing and is provided for convenience only.",
    ],
    points: [
      "A booking request is an offer to book. It is not a confirmed reservation until the venue owner confirms it, and its status is shown in the customer's account.",
      "Booking statuses on the Platform include pending, confirmed, completed, and cancelled.",
      "The guest count must not exceed the capacity stated for the venue.",
      "The Platform shows reserved dates to help customers choose an available date, but availability is ultimately determined by the venue owner.",
    ],
  },
  {
    id: "confirmation",
    title: "Booking Confirmation",
    icon: CheckCircle,
    paragraphs: [
      "A booking is confirmed only when the venue owner marks it as confirmed. Venue owners may decline or cancel a request, for example if the date is no longer available. When a booking is cancelled by a venue owner, a reason is recorded and shown to the customer.",
      "Once a booking is confirmed, the customer and the venue owner are each responsible for honouring it in accordance with the terms agreed between them.",
    ],
  },
  {
    id: "payments",
    title: "Payments and Fees",
    icon: CreditCard,
    paragraphs: [
      "The Platform does not currently process payments for bookings. Prices shown on the Platform are set by venue owners. Any deposit, advance payment, or final payment is arranged directly between the customer and the venue owner, and EventSpot is not responsible for payments made outside the Platform.",
      "EventSpot does not currently charge customers a fee to browse venues or submit booking requests. We may introduce fees for certain services in the future. If we do, we will update these Terms and give notice on the Platform before any new fee applies.",
    ],
  },
  {
    id: "cancellation",
    title: "Cancellation and Refund Policies",
    icon: XCircle,
    paragraphs: [
      "Cancellation, rescheduling, and refund terms are set by each venue owner and agreed between the customer and the venue owner. EventSpot does not set a universal cancellation or refund policy and does not guarantee any refund.",
      "Customers should ask about the venue's cancellation and refund terms before the booking is confirmed. Because payments are arranged directly with the venue, any refund is the responsibility of the venue owner. Customers can remove or withdraw eligible bookings from their account, and venue owners can cancel bookings with a stated reason.",
    ],
  },
  {
    id: "customers",
    title: "Responsibilities of Customers",
    icon: Users,
    points: [
      "Provide accurate booking details, including your event date, event type, and guest count.",
      "Review the venue's information, menus, rules, and any cancellation or payment terms before you book.",
      "Use the venue responsibly, follow the venue's rules, and comply with applicable laws.",
      "Be responsible for any damage to the venue or its property caused by you or your guests, as agreed with the venue owner.",
      "Communicate respectfully with venue owners and with EventSpot.",
    ],
  },
  {
    id: "owners",
    title: "Responsibilities of Venue Owners",
    icon: Store,
    paragraphs: [
      "If you list a venue, you confirm that you own it or are authorised to list and rent it, and you agree to the following:",
    ],
    points: [
      "Keep your listing, photos, pricing, menus, capacity, and contact details accurate and up to date.",
      "Hold all licences, permits, and insurance required to operate the venue and host events, and comply with applicable laws and safety requirements.",
      "Review booking requests promptly, keep your reserved dates accurate, and honour bookings you have confirmed.",
      "Clearly communicate your pricing, payment, cancellation, and refund terms to customers.",
      "Provide the venue, facilities, and services as described in your listing.",
      "Treat customers fairly and handle their personal information only for the purpose of fulfilling the booking.",
    ],
  },
  {
    id: "prohibited",
    title: "Prohibited Activities",
    icon: Ban,
    paragraphs: ["You agree not to:"],
    points: [
      "Provide false, misleading, or fraudulent information, including fake listings or fake bookings.",
      "Impersonate another person or misrepresent your affiliation with any person or business.",
      "Post unlawful, defamatory, harassing, discriminatory, or otherwise offensive content.",
      "Upload content you do not have the right to use, or that infringes someone else's rights.",
      "Attempt to gain unauthorised access to the Platform, other accounts, or our systems, or interfere with its operation.",
      "Use bots, scrapers, or other automated tools to collect data from the Platform without our permission.",
      "Use the Platform to send spam or unsolicited promotional messages.",
      "Arrange bookings in a way intended to avoid the Platform's processes in breach of these Terms, or use the Platform for any unlawful purpose.",
    ],
  },
  {
    id: "reviews",
    title: "Reviews and User-Generated Content",
    icon: Star,
    paragraphs: [
      "Customers who have made a booking may post ratings and reviews, and venue owners may reply to reviews. Reviews must be honest, based on your own experience, and respectful.",
      "You keep ownership of the content you submit, including reviews, messages, photographs, and videos. By submitting content, you grant EventSpot a non-exclusive, worldwide, royalty-free licence to host, display, reproduce, and distribute it on and in connection with the Platform. You confirm that you have the rights needed to grant this licence.",
      "We may remove or edit content that violates these Terms or applicable law. We do not review all content before it is posted, and views expressed in user content are those of the author, not EventSpot.",
    ],
  },
  {
    id: "ip",
    title: "Intellectual Property",
    icon: Copyright,
    paragraphs: [
      "The Platform, including its design, software, text, graphics, logos, and the EventSpot name, is owned by EventSpot or its licensors and is protected by applicable intellectual property laws. You may use the Platform for its intended purposes, but you may not copy, modify, distribute, reverse engineer, or create derivative works from it without our written permission.",
    ],
  },
  {
    id: "availability",
    title: "Platform Availability",
    icon: Server,
    paragraphs: [
      "We work to keep the Platform available and reliable, but we do not guarantee uninterrupted or error-free access. The Platform may be unavailable from time to time because of maintenance, updates, technical issues, or events beyond our control. We may modify, suspend, or discontinue any feature at any time.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    icon: Scale,
    paragraphs: [
      "To the fullest extent permitted by law, the Platform is provided on an \"as is\" and \"as available\" basis, and EventSpot makes no warranties, express or implied, about its accuracy, reliability, or fitness for a particular purpose.",
      "EventSpot is not responsible for the condition, safety, quality, legality, or availability of any venue, for the acts or omissions of venue owners, customers, or other users, or for disputes, cancellations, or payments arranged between them. To the fullest extent permitted by law, EventSpot will not be liable for any indirect, incidental, special, or consequential loss, or for loss of profit, revenue, data, or goodwill, arising from your use of the Platform.",
      "Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law.",
    ],
  },
  {
    id: "disputes",
    title: "Dispute Resolution",
    icon: Gavel,
    paragraphs: [
      "Disputes about a booking, a venue, or a payment are primarily between the customer and the venue owner, and we encourage the parties to resolve them directly and in good faith. EventSpot may, at its discretion, help the parties communicate, but it is not obliged to resolve or decide disputes between users.",
      "If you have a dispute with EventSpot, please contact us first so we can try to resolve it informally. If it cannot be resolved informally, it will be handled under the Governing Law section below.",
    ],
  },
  {
    id: "termination",
    title: "Account Suspension and Termination",
    icon: UserX,
    paragraphs: [
      "You may stop using the Platform at any time and may ask us to close your account by contacting us.",
      "We may suspend, deactivate, or terminate your account, or remove content or listings, if we believe you have breached these Terms, provided false information, put other users or the Platform at risk, or if required by law. Where reasonable, we will tell you why. Provisions of these Terms that by their nature should continue after termination will remain in effect.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    icon: RefreshCw,
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will post the updated version on this page and change the \"Last updated\" date. If a change is significant, we will take reasonable steps to notify you. Your continued use of the Platform after changes take effect means you accept the updated Terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    icon: Globe,
    paragraphs: [
      "These Terms are governed by the laws of Pakistan. Subject to any mandatory consumer protection rules that apply to you, the competent courts of Pakistan will have jurisdiction over any dispute arising from these Terms or your use of the Platform.",
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: Mail,
    paragraphs: [
      `If you have any questions about these Terms, you can reach EventSpot at ${SITE.email}, by phone on ${SITE.phone.display}, or by post at ${SITE.address.lines.join(", ")}.`,
    ],
  },
];

const Terms = () => {
  const { t } = useTranslation();
  return (
    <LegalPage
      title={t("terms.title")}
      intro={t("terms.intro")}
      lastUpdatedLabel={t("terms.last_updated")}
      icon={FileText}
      sections={sections}
      contactTitle={t("terms.contact_title")}
      contactDescription={t("terms.contact_desc")}
      relatedLink={{ to: "/privacy", label: t("privacy.title") }}
    />
  );
};

export default Terms;
