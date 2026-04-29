import { Link, NavLink } from "react-router-dom";
import { MapPin, Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/treatments", label: "Treatments" },
  { to: "/doctor", label: "Doctor Profile" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="icon-tile font-display text-lg">K</div>
          <div className="leading-tight">
            <div className="font-display font-semibold text-foreground">Kelkar Dental Clinic</div>
            <div className="text-xs text-muted-foreground">Center For Fixed Teeth In 72 Hours</div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 bg-muted/60 rounded-full px-2 py-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition ${
                  isActive ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <a href="https://maps.app.goo.gl/bPujxp88E1TpuHF3A" target="_blank" rel="noreferrer" className="btn-outline text-sm">
            <MapPin className="w-4 h-4" /> Maps
          </a>
          <a href="tel:9420151805" className="btn-primary text-sm">
            <Phone className="w-4 h-4" /> Call Now
          </a>
        </div>

        <button className="md:hidden p-2 rounded-md text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-card">
          <div className="px-4 py-3 flex flex-col gap-1">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium ${
                    isActive ? "bg-muted text-foreground" : "text-muted-foreground"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <div className="flex gap-2 pt-2">
              <a href="https://maps.app.goo.gl/bPujxp88E1TpuHF3A" target="_blank" rel="noreferrer" className="btn-outline text-sm flex-1 justify-center">
                <MapPin className="w-4 h-4" /> Maps
              </a>
              <a href="tel:9420151805" className="btn-primary text-sm flex-1 justify-center">
                <Phone className="w-4 h-4" /> Call
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
