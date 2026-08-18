import { ArrowRight, CheckCircle2, Users, ScanLine, ClipboardCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-950"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/7648057/pexels-photo-7648057.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Event registration desk"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/70" />
      </div>

      {/* Glow accents */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="absolute bottom-0 -left-32 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Onsite Badging & Scanning Services
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            Seamless check-ins.
            <br />
            <span className="text-amber-400">Memorable</span> events.
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-xl leading-relaxed">
            RegistrationTeam.in delivers professional onsite registration,
            badge printing, and attendee scanning for conferences, trade
            shows, and corporate events across India — so your guests spend
            less time in line and more time engaging.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#why-us"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-all hover:shadow-xl hover:shadow-amber-500/30 group"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {[
              'Pre-event setup',
              'Real-time scanning',
              'Live attendance reports',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-slate-400 text-sm">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Stats card */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-5">
            <StatCard icon={<Users className="w-6 h-6" />} value="500K+" label="Attendees badged" />
            <StatCard icon={<ScanLine className="w-6 h-6" />} value="1,200+" label="Events powered" />
            <StatCard icon={<ClipboardCheck className="w-6 h-6" />} value="30 sec" label="Avg. check-in time" />
            <StatCard icon={<CheckCircle2 className="w-6 h-6" />} value="99.9%" label="Scan accuracy" />
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 hover:bg-white/[0.07] transition-colors">
      <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-4">
        {icon}
      </div>
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
}
