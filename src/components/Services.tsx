import {
  IdCard,
  ScanLine,
  BarChart3,
  Users,
  Printer,
  ShieldCheck,
} from 'lucide-react';

const services = [
  {
    icon: <IdCard className="w-6 h-6" />,
    title: 'Onsite Badge Printing',
    description:
      'Professional photo-ID badges printed on demand with your branding, QR codes, and access levels — ready in seconds.',
  },
  {
    icon: <ScanLine className="w-6 h-6" />,
    title: 'QR & Barcode Scanning',
    description:
      'Fast, reliable check-in scanning using handheld devices and self-service kiosks with instant validation.',
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Registration Staffing',
    description:
      'Trained, uniformed registration agents who manage your front desk, VIP lanes, and walk-up registrations.',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: 'Live Attendance Analytics',
    description:
      'Real-time dashboards showing check-in flow, peak times, and no-shows — exported to your team anytime.',
  },
  {
    icon: <Printer className="w-6 h-6" />,
    title: 'Pre-Printed Badge Kits',
    description:
      'For large events, we pre-print and sort badge kits by category so distribution is instant on the day.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Access Control',
    description:
      'Zone-level access scanning ensures only authorized attendees enter restricted areas, sessions, or lounges.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-widest">
            What We Do
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Full-service event registration
          </h2>
          <p className="mt-4 text-slate-600 text-lg">
            From pre-event planning to post-event reporting, we handle every
            touchpoint of your attendee journey.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl bg-white p-7 border border-slate-200 hover:border-amber-300 hover:shadow-xl hover:shadow-amber-500/5 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {s.title}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
