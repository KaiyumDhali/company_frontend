import { CompanyData, getCompanies } from "@/api";
import { useFetch } from "@/hooks/useFetch";

import {
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
} from "lucide-react";

import { Link } from "react-router-dom";

/* -------------------------------------------------------------------------- */
/*                                   FOOTER                                   */
/* -------------------------------------------------------------------------- */

const Footer = () => {
  // Load company data
  const {
    data: companies,
    loading: companiesLoading,
    error: companiesError,
  } = useFetch<CompanyData>(getCompanies);

  const company = companies && companies.length > 0 ? companies[0] : null;

  return (
    <footer className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-12">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ------------------------------------------------------------------ */}
          {/*                           COMPANY INFO                             */}
          {/* ------------------------------------------------------------------ */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-12 w-30 px-2 bg-gray-300 rounded-md flex items-center justify-center overflow-hidden">
                {company?.left_logo ? (
                  <img decoding="async" 
                    src={`https://nrbsoftware.com/setting/public/storage/${company.left_logo}`}
                    alt="Company Logo"
                    className="h-10 w-30 object-contain"
                  />
                ) : (
                  <span className="text-xs text-gray-500">No Logo</span>
                )}
              </div>
            </div>

            <p className="text-muted-foreground mb-4 max-w-md">
              Innovative software solutions that drive business growth. We
              specialize in custom development, web applications, and digital
              transformation services.
            </p>

            <div className="flex space-x-4">
              {/* Facebook */}
              <a
                href={company?.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </a>

              {/* Twitter */}
              <a
                href={company?.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter className="h-5 w-5 text-primary" />
              </a>

              {/* LinkedIn */}
              <a
                href={company?.linkdin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="h-5 w-5 text-primary" />
              </a>

              {/* YouTube */}
              <a
                href={company?.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Youtube className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {/* ------------------------------------------------------------------ */}
          {/*                             QUICK LINKS                             */}
          {/* ------------------------------------------------------------------ */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* ------------------------------------------------------------------ */}
          {/*                            CONTACT INFO                             */}
          {/* ------------------------------------------------------------------ */}
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>

            {companiesLoading && (
              <p className="text-sm text-muted-foreground">Loading...</p>
            )}

            {companiesError && (
              <p className="text-sm text-red-500">
                Failed to load company info.
              </p>
            )}

            {!companiesLoading &&
              !companiesError &&
              companies &&
              companies.length > 0 && (
                <ul className="space-y-3">
                  {companies.map((company) => (
                    <li key={company.id}>
                      {/* Email */}
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground text-sm">
                          {company.email}
                        </span>
                      </div>

                      {/* Phone */}
                      <div className="flex items-center space-x-2 mt-2">
                        <Phone className="h-4 w-4 text-primary" />
                        <span className="text-muted-foreground text-sm">
                          {company.phone_number}
                        </span>
                      </div>

                      {/* Address */}
                      <div className="flex items-center space-x-2 mt-2">
                        <MapPin className="h-6 w-6 text-primary" />
                        <address className="text-muted-foreground text-sm not-italic">
                          {company.company_address}
                        </address>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/*                           FOOTER BOTTOM                            */}
        {/* ------------------------------------------------------------------ */}

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} NRB Software. All rights reserved. Built
            with precision and passion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
