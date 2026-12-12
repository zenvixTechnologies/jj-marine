// components/GlobalOfficesSection.jsx

import { Globe2, MapPin, Phone, Mail, User, Briefcase, Building2 } from "lucide-react";

const OFFICE_PHONE = { display: "0477 208 1100", tel: "+914772081100" };
const EMAIL = "info.hr@jjmarinelogistics.com";

const offices = [
  {
    region: "India",
    label: "Head Office",
    company: "JJ Marine Logistics & HR Solutions Pvt. Ltd.",
    address: "Alappuzha, Kerala, India",
    contactName: "Mrs. Janet Tijo",
    designation: "HR Manager",
    phones: [
      { label: "Office", ...OFFICE_PHONE },
      { label: "Mobile", display: "+91 99471 92482", tel: "+919947192482" },
    ],
    email: EMAIL,
    isHeadOffice: true,
  },
  {
    region: "United Arab Emirates",
    label: "Regional Contact",
    contactName: "Albin",
    designation: "IT and Recruitment Support Manager",
    email: EMAIL,
  },
  {
    region: "Europe",
    label: "Regional Contact",
    address: "Zgierska 93/105, Łódź, Poland",
    contactName: "Abin Joseph",
    designation: "Recruitment Manager",
    email: EMAIL,
  },
  {
    region: "Japan",
    label: "Regional Contact",
    contactName: "Dr. Ambily Thankachan",
    designation: "Marine Weather Forecasting Manager",
    email: EMAIL,
  },
];

function InfoRow({ icon: Icon, children }) {
  return (
    <li className="flex items-start gap-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-marine-gold" />
      <div className="min-w-0 break-words">{children}</div>
    </li>
  );
}

export default function GlobalOfficesSection() {
  return (
    <section className="bg-[#e6e8e1]/60 py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-6">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <div className="mb-3 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.25em] text-marine-gold">
            <Globe2 className="h-4 w-4" />
            <span>Our Global Presence</span>
          </div>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.7rem)] font-bold text-marine-primary">
            Offices & Regional Contacts
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-marine-text md:text-base">
            Reach our head office in India or connect with our representatives across the UAE, Europe, and Japan.
          </p>
        </div>

        {/* Offices Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((office) => (
            <div
              key={office.region}
              className={[
                "group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl",
                office.isHeadOffice ? "border-marine-gold ring-2 ring-marine-gold/20" : "border-gray-100",
              ].join(" ")}
            >
              {/* Card Header */}
              <div className="relative bg-gradient-to-br from-[#0a2728] via-[#0f3d3e] to-[#1e6f5c] px-5 py-5">
                <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-marine-gold/60 bg-[#071f20] transition-colors group-hover:border-marine-gold">
                    {office.isHeadOffice ? (
                      <Building2 className="h-5 w-5 text-marine-gold" />
                    ) : (
                      <Globe2 className="h-5 w-5 text-marine-gold" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-marine-gold">
                      {office.label}
                    </p>
                    <h3 className="font-display text-lg font-bold leading-tight text-white">
                      {office.region}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                {office.company && (
                  <p className="mb-3 text-sm font-semibold text-marine-primary">{office.company}</p>
                )}

                {/* Contact Person */}
                <div className="mb-4 rounded-xl bg-[#e2e8e8]/60 px-3.5 py-3">
                  <div className="flex items-center gap-2 text-[0.95rem] font-bold text-marine-primary">
                    <User className="h-4 w-4 text-marine-gold" />
                    {office.contactName}
                  </div>
                  <div className="mt-1 flex items-start gap-2 text-[0.7rem] font-bold uppercase tracking-wider text-[#1e6f5c]">
                    <Briefcase className="mt-px h-3.5 w-3.5 shrink-0" />
                    <span>{office.designation}</span>
                  </div>
                </div>

                <ul className="space-y-3 text-sm text-marine-text">
                  {office.address && <InfoRow icon={MapPin}>{office.address}</InfoRow>}
                  {office.phones?.map((phone) => (
                    <InfoRow key={phone.tel} icon={Phone}>
                      <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        {phone.label}:
                      </span>
                      <a href={`tel:${phone.tel}`} className="transition-colors hover:text-marine-gold">
                        {phone.display}
                      </a>
                    </InfoRow>
                  ))}
                  <InfoRow icon={Mail}>
                    <a href={`mailto:${office.email}`} className="transition-colors hover:text-marine-gold">
                      {office.email}
                    </a>
                  </InfoRow>
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
