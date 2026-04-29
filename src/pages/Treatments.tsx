import TreatmentCard from "../components/TreatmentCard";
import SectionHeading from "../components/SectionHeading";

const treatments = [
  "Advanced dental treatments under one roof",
  "Cosmetic dental treatment & smile design",
  "Root canal treatment",
  "Crown & bridge — ceramic, metal, zirconium",
  "Teeth whitening / bleaching",
  "Pediatric dental treatment",
  "Partial & complete dentures",
  "Flexible & cast partial dentures",
  "Implants for loose complete dentures",
  "Implants for one, many or all missing teeth",
  "Full mouth reconstruction",
  "Bone augmentation surgeries for implants",
  "Direct & indirect sinus lift",
  "Ridge widening procedures",
  "Economical P&P dental implant treatment",
  "Periodontal surgical treatment",
  "Third molar (wisdom tooth) surgeries",
];

export default function Treatments() {
  return (
    <>
      <section className="bg-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <span className="chip">Treatments</span>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4 max-w-3xl text-foreground">
            Advanced dental care, all under one roof
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Our treatment menu covers preventive, restorative, cosmetic and advanced surgical dentistry —
            using modern equipment and proven protocols.
          </p>
        </div>
      </section>

      <section className="bg-page">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t) => <TreatmentCard key={t} title={t} />)}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <span className="chip">Featured</span>
          <SectionHeading title="Dental Implant Treatment" />
          <div className="prose-styled mt-6 space-y-6 text-muted-foreground leading-relaxed">
            <p>
              A dental implant is a small screw-like medical device surgically placed in the jaw bone where
              missing teeth are to be replaced permanently. Implants can replace a single tooth, multiple
              teeth, or support full dentures.
            </p>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">Why consider dental implants?</h3>
              <p className="mt-2">
                Missing teeth can lead to an unattractive smile, loose dentures and difficulty eating.
                Implants offer a stable, long-lasting alternative to bridges and removable dentures, helping
                preserve bone and natural function.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground">How are dental implants placed?</h3>
              <p className="mt-2">
                Dental implantation is meticulously planned and usually completed in two stages, performed in
                the clinic with local anaesthesia and modern surgical protocols.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 mt-2">
              <div className="card-soft p-6">
                <div className="font-display text-lg font-semibold text-foreground">Stage 1 — Implant placement & healing</div>
                <p className="mt-2 text-sm">
                  The implant is placed into the jaw bone under local anaesthesia. Over the following weeks,
                  the bone integrates with the implant surface (osseointegration) to form a stable foundation.
                </p>
              </div>
              <div className="card-soft p-6">
                <div className="font-display text-lg font-semibold text-foreground">Stage 2 — Crown / prosthesis</div>
                <p className="mt-2 text-sm">
                  Once healed, a custom crown, bridge or denture is attached to the implant — restoring
                  natural appearance, chewing function and confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
