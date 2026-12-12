import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SITE } from "../../constants/siteConfig";
import { useAuth } from "../../context/AuthContext";
import { MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  // Account links depend on whether and how the visitor is signed in.
  const dashboardLink =
    user?.role === "owner"
      ? { to: "/owner/dashboard", label: t("nav.dashboard") }
      : user?.role === "admin"
        ? { to: "/admin/dashboard", label: t("nav.admin_panel") }
        : { to: "/my-bookings", label: t("nav.my_bookings") };
  const accountLinks = user
    ? [{ to: "/profile", label: t("nav.profile") }, dashboardLink]
    : [
        { to: "/auth/login", label: t("nav.login") },
        { to: "/auth/register", label: t("nav.register") },
      ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* BRAND SECTION - Simplified for SVG logo */}
          <div className="space-y-4">
            <div className="mb-2">
              <img loading="lazy" decoding="async"
                src="https://res.cloudinary.com/duu5ede4m/image/upload/v1786954435/logo_vni9fr.svg"
                alt="EventSpot"
                className="h-16 w-auto"
              />
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          {/* EXPLORE */}
          <div className="space-y-4">
            <h3 className="text-white font-medium text-sm uppercase tracking-wider">
              {t("footer.explore")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                >
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link
                  to="/venues"
                  className="text-gray-400 hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                >
                  {t("footer.browse")}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                >
                  {t("footer.about_us")}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                >
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* ACCOUNT */}
          <div className="space-y-4">
            <h3 className="text-white font-medium text-sm uppercase tracking-wider">
              {t("footer.account")}
            </h3>
            <ul className="space-y-2">
              {accountLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-yellow-500 text-sm transition-colors duration-200 block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div className="space-y-4">
            <h3 className="text-white font-medium text-sm uppercase tracking-wider">
              {t("footer.contact")}
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <a href={`tel:${SITE.phone.tel}`} className="text-gray-400 hover:text-yellow-500 transition-colors">{SITE.phone.display}</a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${SITE.email}`} className="text-gray-400 hover:text-yellow-500 transition-colors">{SITE.email}</a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">{SITE.address.short}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="my-8 border-t border-gray-800"></div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm text-center md:text-left mb-4 md:mb-0">
            © {new Date().getFullYear()} {SITE.name}. {t("footer.rights")}
          </p>
          <div className="flex space-x-6">
            <Link
              to="/privacy"
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200"
            >
              {t("footer.privacy")}
            </Link>
            <Link
              to="/terms"
              className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-200"
            >
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
