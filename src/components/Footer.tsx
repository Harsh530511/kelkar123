import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="icon-tile font-display text-lg">K</div>
            <div className="font-display font-semibold">Kelkar Dental Clinic</div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Implant & fixed-teeth specialists in Pune. Center for fixed teeth in 72 hours.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Pages</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/treatments" className="hover:text-foreground">Treatments</Link></li>
            <li><Link to="/doctor" className="hover:text-foreground">Doctor Profile</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> <a href="tel:9420151805">9420151805</a></li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> <a href="mailto:suchitkelkar@gmail.com">suchitkelkar@gmail.com</a></li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Pune, India</li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Locations</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>JM Road, Pune - 411004</li>
            <li>Lullanagar, Pune - 411040</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Kelkar Dental Clinic. All rights reserved.
      </div>
    </footer>
  );
}
