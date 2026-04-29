import { Link } from "react-router-dom";
import { Phone, MapPin, ExternalLink, Award, ShieldCheck, Sparkles, ArrowRight } from "lucide-react";
import TreatmentCard from "../components/TreatmentCard";

const homeTreatments = [
  "Advanced dental treatments under one roof",
  "Cosmetic dental treatment & smile design",
  "Root canal treatment",
  "Crown & bridge — ceramic, metal, zirconium",
  "Teeth whitening / bleaching",
  "Pediatric dental treatment",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid gap-10 lg:grid-cols-[1.3fr_1fr] items-start">
          <div>
            <span className="chip"><Sparkles className="w-3.5 h-3.5" /> Implant & Fixed-Teeth Specialists in Pune</span>
            <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-5 leading-[1.05] text-foreground">
              Kelkar Dental Clinic
            </h1>
            <p className="font-display text-2xl sm:text-3xl text-primary mt-3">
              Center For Fixed Teeth In 72 Hours
            </p>
            <p className="mt-6 text-muted-foreground max-w-xl leading-relaxed">
              Advanced dental care and implant dentistry by <strong className="text-foreground">Dr. Suchit Kelkar</strong>,
              Dental Surgeon and Implantologist — with specialized focus on fixed teeth, dental implants,
              cosmetic dental care and modern treatment procedures.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="tel:9420151805" className="btn-primary"><Phone className="w-4 h-4" /> Call Now</a>
              <a href="https://maps.app.goo.gl/bPujxp88E1TpuHF3A" target="_blank" rel="noreferrer" className="btn-outline">
                <MapPin className="w-4 h-4" /> Get Directions
              </a>
              <a href="https://maps.app.goo.gl/bPujxp88E1TpuHF3A" target="_blank" rel="noreferrer" className="text-sm font-medium text-foreground inline-flex items-center gap-1.5">
                View Google Profile <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="card-soft p-6 sm:p-7">
            <div className="font-display text-xl font-semibold mb-5">Why Patients Choose Us</div>
            <ul className="space-y-5">
              <li className="flex gap-4">
                <div className="icon-tile shrink-0"><Award className="w-5 h-5" /></div>
                <div>
                  <div className="font-medium text-foreground">30+ Years of Practice</div>
                  <div className="text-sm text-muted-foreground">Graduated from Pune University, 1995–96.</div>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="icon-tile shrink-0"><ShieldCheck className="w-5 h-5" /></div>
                <div>
                  <div className="font-medium text-foreground">Indian Patent Holder</div>
                  <div className="text-sm text-muted-foreground">Indigenously developed P&P Dental Implant System.</div>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="icon-tile shrink-0"><Sparkles className="w-5 h-5" /></div>
                <div>
                  <div className="font-medium text-foreground">Advanced Procedures</div>
                  <div className="text-sm text-muted-foreground">Sinus lift, ridge augmentation, full-mouth rehab.</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Treatments preview */}
      <section className="bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">Comprehensive Dental Care</h2>
              <p className="mt-2 text-muted-foreground">From routine check-ups to advanced implant surgery — all under one roof.</p>
            </div>
            <Link to="/treatments" className="btn-outline self-start">All treatments <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {homeTreatments.map((t) => <TreatmentCard key={t} title={t} />)}
          </div>
        </div>
      </section>

      {/* Doctor highlight */}
      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <span className="chip">Meet the Doctor</span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mt-3 text-foreground">Dr. Suchit Kelkar</h2>
            <p className="text-primary font-medium mt-1">Dental Surgeon, Implantologist</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Indian patent holder for simplified implant design and plasma-treated implant surfaces.
              Project supported by the Ministry of Science & Technology under the Technopreneur Promotion Programme.
            </p>
            <Link to="/doctor" className="btn-primary mt-6">Read full profile <ArrowRight className="w-4 h-4" /></Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { v: "30+", l: "Years Practice" },
              { v: "2", l: "Pune Locations" },
              { v: "P&P", l: "Patented Implant System" },
            ].map((s) => (
              <div key={s.l} className="card-soft p-6 text-center">
                <div className="font-display text-3xl text-primary">{s.v}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Book your dental consultation today
          </h2>
          <p className="mt-3 text-muted-foreground">Two convenient locations in Pune. Walk in or call to schedule.</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a href="tel:9420151805" className="btn-primary"><Phone className="w-4 h-4" /> 9420151805</a>
            <Link to="/contact" className="btn-outline"><MapPin className="w-4 h-4" /> View Locations</Link>
          </div>
        </div>
      </section>
    </>
  );
}
