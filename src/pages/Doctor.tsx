import { Mail, Phone, GraduationCap, Award, FlaskConical, Trophy } from "lucide-react";

const credentials = [
  { icon: GraduationCap, title: "Education", body: "Graduated from Pune University, 1995–96." },
  { icon: Award, title: "Patent Holder", body: "Indian patent for simplified implant design (\"smart design\")." },
  { icon: FlaskConical, title: "Research", body: "Implant surface treatment with plasma / multi-etch technology." },
  { icon: Trophy, title: "Recognition", body: "Project supported by Ministry of Science & Technology (TePP)." },
];

export default function Doctor() {
  return (
    <>
      <section className="bg-hero">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <span className="chip">Doctor Profile</span>
          <h1 className="font-display text-5xl sm:text-6xl font-semibold mt-4 text-foreground">Dr. Suchit Kelkar</h1>
          <p className="text-primary text-lg font-medium mt-2">Dental Surgeon, Implantologist</p>
          <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed max-w-3xl">
            <p>
              Dr. Suchit Kelkar is a Dental Surgeon and Dental Implantologist based in Pune. He graduated from
              Pune University in 1995–96 and has built decades of practical experience in dental treatments,
              with special expertise in dental implantology.
            </p>
            <p>
              He has indigenously developed the <strong className="text-foreground">P&P Dental Implant System</strong> and brings
              substantial research experience in implant dentistry. Dr. Kelkar is an Indian patent holder for
              simplified implant design — also known as <em>smart design</em> — and for implant surface treatment
              using plasma treatment / multi-etch.
            </p>
            <p>
              His project has been supported by the <strong className="text-foreground">Ministry of Science & Technology</strong> under
              the Technopreneur Promotion Programme. He is also a member of the Indian Intellectual Property
              Owners Forum.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="mailto:suchitkelkar@gmail.com" className="btn-primary"><Mail className="w-4 h-4" /> Email the Doctor</a>
            <a href="tel:9420151805" className="btn-outline"><Phone className="w-4 h-4" /> Call Clinic</a>
          </div>
        </div>
      </section>

      <section className="bg-page">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid gap-5 sm:grid-cols-2">
          {credentials.map((c) => (
            <div key={c.title} className="card-soft p-6 flex gap-4">
              <div className="icon-tile shrink-0"><c.icon className="w-5 h-5" /></div>
              <div>
                <div className="font-display text-lg font-semibold text-foreground">{c.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
