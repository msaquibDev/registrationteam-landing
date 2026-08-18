import { QrCode, Mail, Phone, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <QrCode className="w-5 h-5 text-slate-950" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-lg tracking-tight">
                  RegistrationTeam
                </span>
                <span className="text-amber-400 text-[11px] font-medium tracking-widest uppercase">
                  .in
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Professional onsite badging and scanning services for events
              across India. Fast check-ins, accurate data, zero stress.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors">Badge Printing</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors">QR Scanning</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors">Staffing</a></li>
              <li><a href="#services" className="text-slate-400 hover:text-amber-400 transition-colors">Access Control</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4" /> hello@registrationteam.in
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4" /> +91 98765 43210
              </li>
              <li className="text-slate-400 text-sm mt-1">Pan-India coverage</li>
            </ul>
            <div className="flex gap-3 mt-5">
              <SocialIcon icon={<Linkedin className="w-4 h-4" />} />
              <SocialIcon icon={<Twitter className="w-4 h-4" />} />
              <SocialIcon icon={<Facebook className="w-4 h-4" />} />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} RegistrationTeam.in. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-400 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <a
      href="#"
      className="w-9 h-9 rounded-lg bg-white/5 hover:bg-amber-500 hover:text-slate-950 text-slate-400 flex items-center justify-center transition-colors"
    >
      {icon}
    </a>
  );
}
