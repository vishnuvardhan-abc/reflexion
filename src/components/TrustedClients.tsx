import React from "react";

import amazon from "@/assets/client-logos/amazon.png";
import amd from "@/assets/client-logos/amd.png";
import google from "@/assets/client-logos/google.png";
import hsbc from "@/assets/client-logos/hsbc.png";
import jpmorgan from "@/assets/client-logos/jpmorgan.png";
import kore from "@/assets/client-logos/kore.png";
import larsen from "@/assets/client-logos/larsen.png";
import qualcomm from "@/assets/client-logos/qualcomm.png";
import tablespace from "@/assets/client-logos/tablespace.png";
import tata from "@/assets/client-logos/tata.png";
import thub from "@/assets/client-logos/thub.png";
import warnerbro from "@/assets/client-logos/warnerbro.png";
import wellsfargo from "@/assets/client-logos/wellsfargo.png";
import wb from "@/assets/client-logos/wb.png";

const clientLogos = [
    { name: "Amazon", src: amazon },
    { name: "AMD", src: amd },
    { name: "Google", src: google },
    { name: "HSBC", src: hsbc },
    { name: "JPMorgan", src: jpmorgan },
    { name: "Kore", src: kore },
    { name: "Larsen & Toubro", src: larsen },
    { name: "Qualcomm", src: qualcomm },
    { name: "Tablespace", src: tablespace },
    { name: "Tata", src: tata },
    { name: "T-Hub", src: thub },
    // { name: "Warner Bros.", src: warnerbro },
    { name: "Wells Fargo", src: wellsfargo },
    { name: "wb", src: wb },
];

const TrustedClients = () => {
    // Duplicate the logos to create a seamless infinite loop
    const infiniteLogos = [...clientLogos, ...clientLogos];

    return (
        <section className="w-full overflow-hidden bg-background py-20 md:py-24">
            {/* Heading */}
            <div className="mx-auto max-w-5xl px-6 text-center">
                <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[#A98252]">
                    Trusted by Leading Organizations
                </p>

                <h2 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#171717] md:text-5xl lg:text-6xl">
                    Organizations That Trust Reflexion
                </h2>

                <p className="mx-auto mt-6 max-w-4xl text-base leading-7 text-[#707070] md:text-lg">
                    Delivering high-quality glass manufacturing solutions trusted by
                    leading organizations across diverse industries.
                </p>
            </div>

            {/* Logo Carousel */}
            <div className="relative mt-16 overflow-hidden">
                {/* Left fade */}
                <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-background to-transparent md:w-32" />

                {/* Right fade */}
                <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-background to-transparent md:w-32" />

                <div className="flex w-max animate-client-scroll gap-6 hover:[animation-play-state:paused]">
                    {infiniteLogos.map((client, index) => (
                        <div
                            key={`${client.name}-${index}`}
                            className="flex h-40 w-64 shrink-0 items-center justify-center rounded-[28px] bg-white px-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] md:h-44 md:w-72"
                        >
                            <img
                                src={client.src}
                                alt={`${client.name} logo`}
                                className="max-h-24 max-w-[85%] object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Animation */}
            <style>{`
        @keyframes clientScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 12px));
          }
        }

        .animate-client-scroll {
          animation: clientScroll 35s linear infinite;
        }
      `}</style>
        </section>
    );
};

export default TrustedClients;