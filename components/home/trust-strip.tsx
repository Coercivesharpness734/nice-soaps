import { Card, Hand, Leaf, Truck } from "@/components/icons";

const points = [
  { icon: Leaf, title: "Natural ingredients", note: "Oils, shea, botanicals" },
  { icon: Hand, title: "Handmade, in batches", note: "Cut and wrapped by hand" },
  { icon: Card, title: "M-Pesa and card", note: "Secure checkout" },
  { icon: Truck, title: "Fast delivery", note: "Nairobi and countrywide" },
];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-[#0e0e0e]" aria-label="Why buy from Onyx & Gold">
      <div className="shell grid grid-cols-2 gap-x-5 gap-y-5 py-6 sm:py-7 md:grid-cols-4">
        {points.map(({ icon: Icon, title, note }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold/80" />
            <div>
              <p className="text-[12.5px] leading-tight text-ivory">{title}</p>
              <p className="mt-1 text-[11px] leading-snug text-body/60">{note}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
