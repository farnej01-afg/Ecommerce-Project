import { useState } from "react";
import PageTransition from "../components/ui/slider";
import { Button } from "@/components/ui/button";
import ShortMessageModal from "@/components/common/shortMsgForm"
import "animate.css";

const GlassPanel = ({ children, className = "" }) => (
  <div
    className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 backdrop-blur-2xl shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_20px_60px_-15px_rgba(0,0,0,0.6)] ${className}`}
  >
    <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/[6 via-white/0 to-transparent" />
    <div className="pointer-events-none absolute -top-24 -left-24 h-56 w-56 rounded-full bg-white/6 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-amber-500/8 blur-3xl" />
    <div className="relative">{children}</div>
  </div>
);

const locations = [
  {
    city: "Kabul Showroom",
    detail: "Antique Frosha Lane, Kabul",
    hours: "Sat – Thu, 9am – 6pm",
    phone: "+93 78 585 8419",
  },
];

const Contact = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [showShortMessageModal, setShowShortMessageModal] = useState(false);

  return (
    <>
      {showIntro && (
        <PageTransition
          words={["Lets Talk About Your Carpet"]}
          onComplete={() => setShowIntro(false)}
        />
      )}

      {showShortMessageModal && (
        <ShortMessageModal onClose={() => setShowShortMessageModal(false)} />
      )}

      <div className="container overflow-x-hidden">
        {/* Hero */}
        <section className="min-w-full min-h-60 bg-black text-white pt-32 sm:pt-40 pb-16 flex flex-col items-center justify-center relative overflow-hidden animate_animated animate__fadeInUp px-4">
          <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-64 w-64 sm:h-95 sm:w-95 rounded-full bg-amber-600/10 blur-[120px]" />
          <h3 className="font-semibold text-4xl sm:text-5xl md:text-7xl tracking-tight text-center mt-3 max-w-4xl leading-tight relative">
            Get in Touch
          </h3>
          <h3 className="text-center text-zinc-400 font-normal mt-6 text-base sm:text-lg md:text-[22px] max-w-2xl relative">
            Whether it's a single rug or a room-by-room commission, tell us what
            you have in mind.
          </h3>
        </section>

        {/* Email composer + Direct contact */}
        <section className="min-w-full bg-zinc-950 text-white py-16 sm:py-24 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 max-w-6xl mx-auto items-start">
            {/* TODO: real email composer UI goes here */}
            <GlassPanel className="p-6 md:p-10">
              <h2 className="font-semibold text-2xl sm:text-3xl tracking-tight">
                Email us directly
              </h2>
              <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
                Email composer coming soon.
              </p>
            </GlassPanel>

            {/* Direct contact + WhatsApp */}
            <div className="flex flex-col gap-6">
              <GlassPanel className="p-6 md:p-8">
                <p className="text-zinc-500 text-sm font-medium">
                  Prefer to just message us?
                </p>
                <h3 className="font-semibold text-xl sm:text-2xl tracking-tight mt-2">
                  WhatsApp is fastest
                </h3>
                <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                  Most custom orders start as a photo and a voice note. Send us
                  both and we'll reply with options same-day.
                </p>
                <a
                  href="https://wa.me/93788544379"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="ghost"
                    className="mt-5 py-5 px-7 rounded-full border border-white/15 hover:bg-white hover:text-black cursor-pointer w-full sm:w-fit font-medium transition-colors"
                  >
                    Message on WhatsApp
                  </Button>
                </a>
              </GlassPanel>

              <GlassPanel className="p-6 md:p-8">
                <h3 className="font-semibold text-lg sm:text-xl tracking-tight">
                  Email
                </h3>
                <p className="text-zinc-300 text-sm mt-2 wrap-break-word">
                  orders@baraticarpets.com
                </p>

                <Button
                  onClick={() => setShowShortMessageModal(true)}
                  variant="ghost"
                  className="mt-4 py-5 px-7 rounded-full border border-white/15 hover:bg-white hover:text-black cursor-pointer w-full sm:w-fit font-medium transition-colors"
                >
                  Send a short message
                </Button>

                <div className="h-px bg-white/10 my-5" />
                <h3 className="font-semibold text-lg sm:text-xl tracking-tight">
                  Phone
                </h3>
                <p className="text-zinc-300 text-sm mt-2">+93 78 854 4379</p>
              </GlassPanel>
            </div>
          </div>
        </section>

        {/* Showrooms */}
        <section className="min-w-full bg-black text-white py-16 sm:py-24 px-4">
          <div className="max-w-6xl mx-auto flex flex-col items-center">
            <h3 className="text-center text-zinc-500 text-sm font-medium uppercase tracking-widest">
              Visit in Person
            </h3>
            <h2 className="font-semibold text-3xl sm:text-4xl md:text-5xl tracking-tight text-center mt-3">
              See the weave before you decide.
            </h2>

            <div className="grid mt-14 w-full justify-items-center">
              {locations.map((loc) => (
                <GlassPanel
                  key={loc.city}
                  className="p-6 md:p-8 w-full max-w-lg"
                >
                  <h4 className="font-semibold text-xl sm:text-2xl tracking-tight">
                    {loc.city}
                  </h4>
                  <p className="text-zinc-400 text-sm mt-3">{loc.detail}</p>
                  <p className="text-zinc-500 text-sm mt-1">{loc.hours}</p>
                  <p className="text-zinc-500 text-sm mt-1">{loc.phone}</p>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
