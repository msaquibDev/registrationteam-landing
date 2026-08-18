import { Clock, Headphones, IndianRupee, Award, Zap, Lock } from 'lucide-react';

const reasons = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Lightning-fast check-ins',
    description: 'Average 30 seconds per attendee — no bottlenecks at peak.',
  },
  {
    icon: <Headphones className="w-5 h-5" />,
    title: 'Dedicated event manager',
    description: 'A single point of contact before, during, and after your event.',
  },
  {
    icon: <IndianRupee className="w-5 h-5" />,
    title: 'Transparent pricing',
    description: 'Clear per-attendee or per-day rates with no hidden charges.',
  },
  {
    icon: <Award className="w-5 h-5" />,
    title: 'Trained uniformed staff',
    description: 'Professional agents who represent your brand at the door.',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: 'Pan-India coverage',
    description: 'Teams deploy across metros and tier-2 cities nationwide.',
  },
  {
    icon: <Lock className="w-5 h-5" />,
    title: 'Data security',
    description: 'Attendee data encrypted and handed over — never retained.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-widest">
              Why RegistrationTeam
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Built for events that can't afford delays
            </h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              We've handled registrations for exhibitions, summits, and
              corporate offsites of every size. Our systems are battle-tested
              for high-density check-in surges.
            </p>

            <div className="mt-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/35138560/pexels-photo-35138560.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Busy trade show floor"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="rounded-2xl bg-white p-6 border border-slate-200 hover:shadow-lg transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
                  {r.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-1.5">
                  {r.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {r.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
