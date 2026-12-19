import { AWS_SERVICES } from '../../data/marketingData';
import { BrandShield } from '../ui/BrandLogo';
import { useTilt3D } from '../../hooks/useTilt3D';

function AwsTile({ service }) {
  const { ref, onPointerMove } = useTilt3D({ glareOnly: true });

  return (
    <div ref={ref} onPointerMove={onPointerMove} className="aws-tile rounded-2xl p-5">
      <h3 className="font-display font-bold text-[0.92rem] text-amberfrost">{service.name}</h3>
      <p className="mt-1.5 text-[0.78rem] text-mint/85 leading-relaxed">{service.desc}</p>
    </div>
  );
}

export default function AwsArchitecture() {
  return (
    <section id="architecture" className="bg-[#FAFCF9] py-10 sm:py-14 relative z-10">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest text-white p-7 sm:p-12 shadow-phone">
          {/* Subtle brand shield watermark echoing dark logo variation */}
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute -top-6 -right-4 opacity-[0.07]"
          >
            <BrandShield variant="dark" className="w-48 h-52" />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-amberfrost text-[0.68rem] font-bold uppercase tracking-[0.12em]">
              AWS Serverless Architecture
            </span>
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-[2.25rem] text-white tracking-tight leading-tight">
              Built for Scale, Reliability &amp; Low Cost
            </h2>
            <p className="mt-2.5 text-[0.94rem] text-mint/85 max-w-2xl leading-relaxed">
              Nine AWS services working together, so every village gets timely warnings at low cost.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {AWS_SERVICES.map((service) => (
                <AwsTile key={service.name} service={service} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
