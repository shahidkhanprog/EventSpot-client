import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ChevronRight, ShieldCheck, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection } from "../animation/Animation";
import { SITE } from "../../constants/siteConfig";

/**
 * Shared layout for long-form legal documents (Terms & Conditions and
 * Privacy Policy) so both pages keep identical branding and structure.
 *
 * Props:
 *  - title, intro, lastUpdatedLabel: header copy
 *  - icon: lucide icon component shown in the header badge
 *  - sections: [{ id, title, icon, paragraphs?, points?, subsections? }]
 *      paragraphs  -> string[]
 *      points      -> string[] (bullet list)
 *      subsections -> [{ heading, paragraphs?, points? }]
 *  - contactTitle, contactDescription: copy for the contact card
 *  - relatedLink: { to, label } link to the companion document
 */
const Bullets = ({ items }) => (
  <ul className="space-y-2 mb-4">
    {items.map((point, i) => (
      <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
        <ChevronRight className="w-4 h-4 text-amber-500 dark:text-amber-400 mt-1 flex-shrink-0" />
        <span>{point}</span>
      </li>
    ))}
  </ul>
);

const Paragraphs = ({ items }) =>
  items.map((text, i) => (
    <p key={i} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
      {text}
    </p>
  ));

const LegalPage = ({
  title,
  intro,
  lastUpdatedLabel,
  icon: HeaderIcon = FileText,
  sections,
  contactTitle,
  contactDescription,
  relatedLink,
}) => (
  <>
    <Helmet>
      <title>{title} - EventSpot</title>
      <meta name="description" content={intro} />
    </Helmet>

    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <AnimatedSection>
            <div className="flex flex-col items-center text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-2xl flex items-center justify-center shadow-xl mb-6">
                <HeaderIcon className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                {title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {lastUpdatedLabel}: {SITE.legalLastUpdated}
              </p>
            </div>
            <p className="text-gray-700 dark:text-gray-300 text-center max-w-3xl mx-auto">
              {intro}
            </p>
          </AnimatedSection>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Table of contents */}
        <nav
          aria-label={title}
          className="mb-12 bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6 border border-gray-100 dark:border-gray-700"
        >
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  {index + 1}. {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <motion.section
              id={section.id}
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: Math.min(index * 0.03, 0.2) }}
              className="scroll-mt-24 bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 p-6 hover:border-amber-200 dark:hover:border-amber-800 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1 w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    {index + 1}. {section.title}
                  </h2>
                  {section.paragraphs && <Paragraphs items={section.paragraphs} />}
                  {section.points && <Bullets items={section.points} />}
                  {section.subsections?.map((sub) => (
                    <div key={sub.heading} className="mt-5">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {sub.heading}
                      </h3>
                      {sub.paragraphs && <Paragraphs items={sub.paragraphs} />}
                      {sub.points && <Bullets items={sub.points} />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Contact */}
        <AnimatedSection className="mt-16 pt-12 border-t border-gray-100 dark:border-gray-800">
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {contactTitle}
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-8">{contactDescription}</p>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
                { icon: Phone, label: "Phone", value: SITE.phone.display, href: `tel:${SITE.phone.tel}` },
                { icon: MapPin, label: "Address", value: SITE.address.short },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
                    {href ? (
                      <a href={href} className="font-medium text-gray-900 dark:text-white hover:text-amber-600 break-words">
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-gray-900 dark:text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {relatedLink && (
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <Link to={relatedLink.to} className="underline hover:text-amber-600">
              {relatedLink.label}
            </Link>
          </div>
        )}
      </div>
    </div>
  </>
);

export default LegalPage;
