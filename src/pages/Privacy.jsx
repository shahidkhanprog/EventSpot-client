import React from "react";
import {
  ShieldCheck, Info, Database, UserCircle, CalendarCheck, Building2, Settings2,
  Share2, Plug, Lock, Cookie, Clock, UserCog, Trash2, Baby, Globe, RefreshCw, Mail,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import LegalPage from "../components/legal/LegalPage";
import { SITE } from "../constants/siteConfig";

/**
 * Privacy Policy.
 * Rendered by the shared LegalPage layout. Statements here are limited to what
 * the EventSpot client does (for example: authentication state kept in browser
 * storage, an embedded Google Maps view, WhatsApp links, email verification
 * codes). Review with the backend and legal counsel before launch.
 */
const sections = [
  {
    id: "introduction",
    title: "Introduction",
    icon: Info,
    paragraphs: [
      "EventSpot (\"EventSpot\", \"we\", \"us\" or \"our\") operates an online event venue booking platform that connects customers with venue owners. This Privacy Policy explains what personal information we collect, how we use and share it, and the choices you have.",
      "By using the Platform, you acknowledge the practices described in this policy. If you do not agree with it, please do not use the Platform. This policy should be read together with our Terms & Conditions.",
    ],
  },
  {
    id: "collection",
    title: "Information We Collect",
    icon: Database,
    paragraphs: [
      "We collect information that you give us directly, information created when you use the Platform, and limited technical information from your browser.",
    ],
    points: [
      "Information you provide: details you enter when you register, update your profile, submit a booking request, list a venue, write a review, or contact us.",
      "Information created through use: your bookings and their status, reviews and replies, and your role on the Platform.",
      "Technical information: standard information your browser sends when it connects to our servers, such as IP address, browser type, and the pages requested, which our hosting and server systems may record for operation and security.",
    ],
  },
  {
    id: "account-info",
    title: "Account Information",
    icon: UserCircle,
    paragraphs: [
      "When you create an account we collect your full name, email address, phone number, and password, and the account type you choose (customer or venue owner). We use your email address to send verification codes. You may also upload a profile picture. Passwords must meet the strength requirements shown during registration.",
    ],
  },
  {
    id: "booking-info",
    title: "Booking Information",
    icon: CalendarCheck,
    paragraphs: [
      "When you submit a booking request we collect the details needed to process it: the venue and menu package selected, your event date, event type, number of guests, your name, email address, and phone number, and any message you include. This information is shared with the venue owner so they can respond to your request. Reviews you write are linked to your account and a booking.",
    ],
  },
  {
    id: "owner-info",
    title: "Venue Owner Information",
    icon: Building2,
    paragraphs: [
      "If you list a venue, we collect the information you submit for the listing, including the venue name, description, location and address, capacity, pricing, menu packages, amenities, contact phone number, and photographs and videos. Most listing information is displayed publicly on the Platform once the listing is approved. We also keep records of the bookings and reviews associated with your venues.",
    ],
  },
  {
    id: "use",
    title: "How We Use Information",
    icon: Settings2,
    points: [
      "To create and manage your account and verify your email address.",
      "To process booking requests, show booking status, and enable communication between customers and venue owners.",
      "To review, publish, and manage venue listings and reviews.",
      "To respond to your enquiries and provide support, including messages sent through the contact form.",
      "To send service messages, such as verification codes and password reset codes.",
      "To maintain the security and integrity of the Platform, prevent misuse or fraud, and enforce our Terms.",
      "To maintain, troubleshoot, and improve the Platform.",
      "To comply with legal obligations.",
    ],
  },
  {
    id: "sharing",
    title: "Data Sharing",
    icon: Share2,
    paragraphs: ["We do not sell your personal information. We share information only in the following circumstances:"],
    points: [
      "With venue owners: when you submit a booking request, the venue owner receives the details needed to handle it, such as your name, contact details, event details, and message.",
      "With customers and the public: venue listings, ratings, reviews, and owner replies are visible to other users, and reviews may display the reviewer's name.",
      "With administrators: EventSpot administrators can view user accounts, venues, bookings, and contact messages to operate and moderate the Platform.",
      "With service providers: companies that help us run the Platform, such as hosting, media storage, and email delivery providers, who may process information on our behalf.",
      "For legal reasons: where required by law, legal process, or a lawful request from a public authority, or to protect the rights, safety, and property of EventSpot, our users, or others.",
      "In a business transfer: if EventSpot is involved in a merger, acquisition, or sale of assets, information may be transferred as part of that transaction.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-Party Services",
    icon: Plug,
    paragraphs: [
      "The Platform uses or links to some third-party services, which have their own privacy practices that we do not control:",
    ],
    points: [
      "Google Maps: venue pages display an embedded map, and the \"Open in Google Maps\" link opens Google Maps. Loading the map shares technical information, such as your IP address, with Google.",
      "WhatsApp: venue pages include a link that opens WhatsApp so you can message the venue owner. Anything you send through WhatsApp is governed by WhatsApp's terms and privacy policy.",
      "Media and image hosting: images, videos, and brand assets may be delivered by content delivery or media hosting services.",
      "Email delivery: verification and password reset codes are sent to your email address using email services.",
    ],
  },
  {
    id: "security",
    title: "Data Security",
    icon: Lock,
    paragraphs: [
      "We take reasonable administrative and technical measures to protect personal information. These include requiring authentication for account features, restricting access to dashboards by user role (customer, venue owner, or administrator), and requiring email verification and strong passwords.",
      "No method of transmission over the internet or of electronic storage is completely secure, so we cannot guarantee absolute security. You can help protect your account by using a unique password, keeping it confidential, and logging out on shared devices. If you believe your account has been compromised, please contact us promptly.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Tracking",
    icon: Cookie,
    paragraphs: [
      "The EventSpot website stores a small amount of information in your browser to work properly: your login token and basic account details (so you stay logged in), your light or dark theme preference, and a temporary token used during password reset. This information stays in your browser storage until you log out, the session ends, or you clear your browser data.",
      "The EventSpot website does not currently use advertising cookies or third-party analytics tools. Third-party services embedded in the Platform, such as Google Maps, may set their own cookies or use similar technologies under their own policies. You can control cookies and site data through your browser settings, although disabling storage may stop parts of the Platform from working, such as staying logged in.",
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    icon: Clock,
    paragraphs: [
      "We keep personal information for as long as your account is active and as needed to provide the Platform, resolve disputes, keep records of bookings, enforce our agreements, and meet legal obligations. When information is no longer needed, we delete it or anonymise it where reasonably possible. Some information, such as booking records and reviews, may be retained after an account is closed where there is a legitimate business or legal reason.",
    ],
  },
  {
    id: "rights",
    title: "Your Privacy Rights",
    icon: UserCog,
    paragraphs: [
      "Depending on where you live, you may have rights over your personal information. We aim to support the following wherever applicable:",
    ],
    points: [
      "Access and correction: you can view and update your name, phone number, and profile picture in your account settings, and you can ask us to correct other information.",
      "Deletion: you can ask us to delete your account and personal information (see Account Deletion below).",
      "Objection and restriction: you can ask us to stop or limit certain uses of your information.",
      "Copy of your information: you can ask for a copy of the personal information we hold about you.",
    ],
    subsections: [
      {
        heading: "How to make a request",
        paragraphs: [
          `Email us at ${SITE.email} from the address linked to your account. We may need to verify your identity before acting on a request, and we may decline requests where the law allows or requires us to.`,
        ],
      },
    ],
  },
  {
    id: "deletion",
    title: "Account Deletion",
    icon: Trash2,
    paragraphs: [
      "To delete your account, contact us using the details below from the email address linked to your account. After verifying your request, we will delete or anonymise your personal information, except for information we are required or permitted to keep, such as booking records needed for the other party to the booking, records needed to resolve disputes, or information we must retain by law. Reviews you have posted and information already shared with venue owners may remain visible or retained.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    icon: Baby,
    paragraphs: [
      "The Platform is intended for adults aged 18 and over and is not directed at children. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will take appropriate steps to delete it.",
    ],
  },
  {
    id: "international",
    title: "International Data Considerations",
    icon: Globe,
    paragraphs: [
      "EventSpot is operated from Pakistan and currently focuses on venues in Pakistan. Your information may be stored and processed in Pakistan or in other countries where our service providers operate, which may have different data protection laws from your own country. By using the Platform you understand that your information may be transferred and processed in these locations.",
    ],
  },
  {
    id: "updates",
    title: "Policy Updates",
    icon: RefreshCw,
    paragraphs: [
      "We may update this Privacy Policy from time to time. When we do, we will post the revised version on this page and update the \"Last updated\" date. If the changes are significant, we will take reasonable steps to let you know. Please review this page periodically.",
    ],
  },
  {
    id: "contact",
    title: "Contact Information",
    icon: Mail,
    paragraphs: [
      `If you have questions or requests about this Privacy Policy or your personal information, you can reach EventSpot at ${SITE.email}, by phone on ${SITE.phone.display}, or by post at ${SITE.address.lines.join(", ")}.`,
    ],
  },
];

const Privacy = () => {
  const { t } = useTranslation();
  return (
    <LegalPage
      title={t("privacy.title")}
      intro={t("privacy.intro")}
      lastUpdatedLabel={t("privacy.last_updated")}
      icon={ShieldCheck}
      sections={sections}
      contactTitle={t("privacy.contact_title")}
      contactDescription={t("privacy.contact_desc")}
      relatedLink={{ to: "/terms", label: t("terms.title") }}
    />
  );
};

export default Privacy;
