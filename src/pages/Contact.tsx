import { Phone, MapPin, Mail, ExternalLink, Clock } from "lucide-react";
import { useState } from "react";

const locations = [
  {
    n: 1,
    name: "Kelkar Dental Clinic — JM Road",
    address: [
      "101, Amit Samruddhi Society",
      "Above Abhyudaya Co-op Bank, Off JM Road",
      "Opp. Balgandharva Police Station",
      "Pune - 411004",
    ],
    phones: ["9420151805", "9822828461"],
    hours: "4:30 PM – 7:30 PM",
    map: "https://maps.app.goo.gl/bPujxp88E1TpuHF3A",
  },
  {
    n: 2,
    name: "Polyclinic — Winners Court, Lullanagar",
    address: [
      'Off. No. 102, Plot No. 23, "Winners Court"',
      "Sahaney Sujan Park",
      "Opp. Manikchand Malabar, Lullanagar",
      "Pune - 411040",
    ],
    phones: ["7276020112"],
    hours: "10:00 AM – 12:30 PM",
    map: "https://share.google/lCvqys0hBfDBMUrNW",
  },
];

const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome during clinic hours, but calling ahead helps us reserve time and reduce your wait.",
  },
  {
    q: "Are dental implants painful?",
    a: "Implant placement is done under local anaesthesia and is typically well tolerated. Mild post-operative discomfort is managed with standard medication.",
  },
  {
    q: "How long does implant treatment take?",
    a: "Healing time varies, but with our protocols many cases can be restored with fixed teeth within 72 hours of placement.",
  },
  {
    q: "Do you offer EMI / payment plans?",
    a: "Yes — please ask at the clinic for current EMI and payment plan options for larger treatments.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card-soft">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
      >
        <span className="font-medium text-foreground">{q}</span>
        <span className={`text-primary text-xl transition ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && <div className="px-5 pb-5 text-sm text-muted-foreground">{a}</div>}
    </div>
  );
}

export default function Contact() {
  return (
    <>
      <section className="bg-hero">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <span className="chip">Get in touch</span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 text-foreground">
            Visit Kelkar Dental Clinic
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Two convenient locations across Pune. Call, email or use Google Maps for directions.
          </p>
        </div>
      </section>

      <section className="bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-6 lg:grid-cols-2">
          {locations.map((l) => (
            <div key={l.n} className="card-soft p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="icon-tile font-display">{l.n}</div>
                <h3 className="font-display text-xl font-semibold text-foreground">{l.name}</h3>
              </div>
              <div className="mt-5 text-sm text-muted-foreground space-y-1">
                {l.address.map((line) => <div key={line}>{line}</div>)}
              </div>
              <div className="mt-5 grid sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Phone</div>
                  <div className="flex flex-wrap gap-2">
                    {l.phones.map((p) => (
                      <a key={p} href={`tel:${p}`} className="text-sm font-medium text-primary inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" /> {p}
                      </a>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1.5">Hours</div>
                  <div className="text-sm text-foreground inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {l.hours}</div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`tel:${l.phones[0]}`} className="btn-primary text-sm"><Phone className="w-4 h-4" /> Call</a>
                <a href={l.map} target="_blank" rel="noreferrer" className="btn-outline text-sm">
                  <MapPin className="w-4 h-4" /> Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="font-display text-3xl font-semibold text-foreground">Email or find us online</h2>
          <p className="mt-2 text-muted-foreground">For appointment requests, treatment queries or follow-ups.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="mailto:suchitkelkar@gmail.com" className="btn-primary"><Mail className="w-4 h-4" /> Email</a>
            <a href="https://maps.app.goo.gl/bPujxp88E1TpuHF3A" target="_blank" rel="noreferrer" className="btn-outline">
              <ExternalLink className="w-4 h-4" /> Google Profile
            </a>
          </div>
        </div>
      </section>

      <section className="bg-page">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
          <h2 className="font-display text-3xl font-semibold text-foreground">Frequently asked questions</h2>
          <p className="mt-2 text-muted-foreground">Quick answers about visiting our clinic and our treatments.</p>
          <div className="mt-6 grid gap-3">
            {faqs.map((f) => <FAQItem key={f.q} {...f} />)}
          </div>
        </div>
      </section>
    </>
  );
}
