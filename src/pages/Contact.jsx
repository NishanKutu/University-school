import * as React from "react";
import { Link } from "react-router-dom";
import UniverseBackground from "@/components/homeComponents/UniverseBackground";
import ContactFormSection from "@/components/contactComponents/ContactFormSection";
import ContactMapSection from "@/components/contactComponents/ContactMapSection";
import {
  fetchContactPageData,
  submitContactInquiry,
} from "@/api/contactPageApi";
import { Sparkles } from "lucide-react";

// Default fallback data (matches the exact JSON shape your Admin Dashboard API returns)
const defaultContactPageData = {
  header: {
    eyebrow: "Admissions & Campus Desk",
    titlePrefix: "Get in",
    titleHighlight: "Touch",
    subtitle:
      "Have questions about admissions, scholarships, academic programmes, or campus tours? Reach out to our team and we will guide your next step.",
  },
  contactChannels: [
    {
      id: "ch-1",
      icon: "location",
      label: "Main Campus Address",
      value: "Madhyapur Thimi, Bagmati Province, Nepal",
      subtext: "Accessible via Araniko Highway • Visitor parking available",
    },
    {
      id: "ch-2",
      icon: "phone",
      label: "Admissions & Reception",
      value: "+977 01-5550192",
      href: "tel:+977015550192",
      subtext: "Sun – Fri, 7:30 AM – 5:00 PM",
    },
    {
      id: "ch-3",
      icon: "email",
      label: "Official Email",
      value: "admissions@stellaracademy.edu.np",
      href: "mailto:admissions@stellaracademy.edu.np",
      subtext: "Average response time under 24 hours",
    },
    {
      id: "ch-4",
      icon: "hours",
      label: "Counseling Hours",
      value: "Sunday – Friday: 8:00 AM – 4:30 PM",
      subtext: "Walk-in academic counseling & guided lab tours",
    },
  ],
  formConfig: {
    badge: "Interactive Inquiry Portal",
    heading: "Send Us a Message",
    description:
      "Fill in the details below. Additional fields configured by the Admin Dashboard appear automatically.",
    submitLabel: "Send Message",
    successTitle: "Inquiry Dispatched!",
    successMessage:
      "Thank you for contacting us. An academic counselor will review your message and respond shortly.",
    resetLabel: "Send Another Inquiry",
  },
  formFields: [
    {
      id: "fld-name",
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
      required: true,
      colSpan: "half",
      enabled: true,
    },
    {
      id: "fld-email",
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "you@example.com",
      required: true,
      colSpan: "half",
      enabled: true,
    },
    {
      id: "fld-phone",
      name: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "+977 98XXXXXXXX",
      required: false,
      colSpan: "half",
      enabled: true,
    },
    {
      id: "fld-inquiry-type",
      name: "inquiryType",
      label: "Inquiry Department",
      type: "select",
      placeholder: "Choose a department",
      required: true,
      colSpan: "half",
      enabled: true,
      options: [
        "Admissions & Enrollment",
        "Scholarship & Financial Aid",
        "A-Level / +2 Programmes",
        "Bachelors (IT & Business)",
        "Masters Programmes",
        "Campus Visit & General Inquiry",
      ],
    },
    {
      id: "fld-message",
      name: "message",
      label: "Your Message",
      type: "textarea",
      placeholder: "Tell us how we can help you...",
      rows: 4,
      required: true,
      colSpan: "full",
      enabled: true,
    },
    {
      id: "fld-tour",
      name: "requestCampusTour",
      label: "I would also like to schedule an in-person campus & lab tour",
      type: "checkbox",
      required: false,
      colSpan: "full",
      enabled: true,
    },
  ],
  mapConfig: {
    eyebrow: "Campus Navigation",
    title: "Find Us on the Map",
    subtitle:
      "Visit our campus in person to explore our innovation labs, library, and student commons.",
    campusName: "Stellar Academy Main Campus",
    address: "Madhyapur Thimi, Bagmati Province, Nepal",
    lat: 27.6788,
    lng: 85.3806,
    zoom: 15,
    embedUrl: "",
    directionsLabel: "Open in Google Maps",
    landmarks: [
      { id: "lm-1", label: "Araniko Highway Junction", distance: "4 min walk" },
      { id: "lm-2", label: "Central Bus Terminal", distance: "6 min drive" },
      {
        id: "lm-3",
        label: "Tribhuvan International Airport",
        distance: "15 min drive",
      },
    ],
  },
};

export default function Contact({ contactPageData, onSubmitForm }) {
  const [liveData, setLiveData] = React.useState(null);

  React.useEffect(() => {
    if (contactPageData) return;

    const controller = new AbortController();
    fetchContactPageData(controller.signal)
      .then((data) => {
        if (data) setLiveData(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          console.warn("Using fallback Contact page data:", err.message);
        }
      });

    return () => controller.abort();
  }, [contactPageData]);

  const activeData = contactPageData || liveData || defaultContactPageData;

  const header = activeData?.header ?? defaultContactPageData.header;
  const contactChannels =
    activeData?.contactChannels ?? defaultContactPageData.contactChannels;
  const formConfig =
    activeData?.formConfig ?? defaultContactPageData.formConfig;
  const formFields =
    activeData?.formFields ?? defaultContactPageData.formFields;
  const mapConfig = activeData?.mapConfig ?? defaultContactPageData.mapConfig;

  const handleFormSubmission = React.useCallback(
    async (values) => {
      if (typeof onSubmitForm === "function") {
        return onSubmitForm(values);
      }
      return submitContactInquiry(values);
    },
    [onSubmitForm],
  );

  return (
    <UniverseBackground>
      {/* Editorial Breadcrumb Bar */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-2 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3 border-b border-border/80 pb-4 text-sm"
        >
          <Link
            to="/"
            className="font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <span className="h-4 w-px bg-border" />
          <span className="inline-flex items-center gap-1.5 font-semibold text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Contact Us</span>
          </span>
        </nav>
      </div>

      {/* Two-Column Contact Channels + Dynamic Admin-Extensible Form */}
      <ContactFormSection
        header={header}
        contactChannels={contactChannels}
        formConfig={formConfig}
        formFields={formFields}
        onSubmitForm={handleFormSubmission}
      />

      {/* Interactive Campus Map */}
      <ContactMapSection mapConfig={mapConfig} />
    </UniverseBackground>
  );
}
