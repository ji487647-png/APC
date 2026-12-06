import React from 'react';
import {
  Headset,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';

interface HeroAndTrustProps {
  onShopNow: () => void;
}

export const HeroAndTrust: React.FC<HeroAndTrustProps> = ({ onShopNow }) => {
  return (
    <div className="flex flex-col gap-3">
      {/* Hero Banner */}
      <div className="relative rounded-xl overflow-hidden border border-slate-200/70 shadow-xs bg-[#C9FAFE]">
        <img
          src="/assets/images/hero_banner.jpg"
          alt="Dhaga Bazar - Your Online Shopping Partner. Best Quality, Best Price Always for You. Up to 70% Off."
          referrerPolicy="no-referrer"
          className="w-full h-auto block object-cover select-none"
        />
        {/* Interactive clickable overlay aligned over the Shop Now CTA and full banner action */}
        <button
          type="button"
          onClick={onShopNow}
          aria-label="Shop Now - Explore Top Offers on Dhaga Bazar"
          className="absolute inset-0 w-full h-full cursor-pointer bg-transparent hover:bg-white/5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-blue-700"
        />
      </div>

      {/* Trust Features Strip */}
      <div className="bg-white rounded-lg border border-slate-200/80 shadow-xs px-4 py-3 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#EEF5FF] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-[#0F52BA]" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-[#0F356E]">
              Secure Payment
            </div>
            <div className="text-[11.5px] text-slate-600">100% Safe</div>
          </div>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#EEF5FF] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5 text-[#0F52BA]" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-[#0F356E]">
              Fast Delivery
            </div>
            <div className="text-[11.5px] text-slate-600">Across India</div>
          </div>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#EEF5FF] flex items-center justify-center shrink-0">
            <PackageCheck className="w-5 h-5 text-[#0F52BA]" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-[#0F356E]">
              Easy Return
            </div>
            <div className="text-[11.5px] text-slate-600">7 Days</div>
          </div>
        </div>

        <div className="flex items-center justify-center md:justify-start gap-3">
          <div className="w-9 h-9 rounded-full bg-[#EEF5FF] flex items-center justify-center shrink-0">
            <Headset className="w-5 h-5 text-[#0F52BA]" />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-bold text-[#0F356E]">
              24x7 Support
            </div>
            <div className="text-[11.5px] text-slate-600">Always Here</div>
          </div>
        </div>
      </div>
    </div>
  );
};
