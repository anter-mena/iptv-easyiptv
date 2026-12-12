import Image from "@/components/ui/image"
import { Marquee } from "@/components/ui/marquee"

/** The hero photo, shared with the preload in src/pages/index.astro. */
export const HERO_IMAGE = { src: "/assets/bg.jpg", sizes: "100vw", quality: 60 }

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden text-white">
      {/* Was a CSS background (.hero-bg): now an optimized, preloaded <img> at high
          priority under the same dark gradient, so it's found early and resized. */}
      <div aria-hidden className="absolute inset-0">
        <Image
          src={HERO_IMAGE.src}
          alt=""
          fill
          priority
          preloaded
          fetchPriority="high"
          sizes={HERO_IMAGE.sizes}
          quality={HERO_IMAGE.quality}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,0,0,0.7)_0%,rgba(0,0,0,0.9)_100%)]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="animate-fade-up">
          <h1 className="mx-auto mb-4 max-w-[280px] text-3xl font-black leading-tight sm:max-w-none sm:text-3xl md:text-6xl lg:text-7xl uppercase tracking-tight [text-shadow:_0_1px_20px_rgb(0_0_0_/_60%)]">
            PREMIUM IPTV SERVICE AT AN<br />
            <span className="text-iptv-green">UNBEATABLE PRICE</span>
          </h1>
          <p className="mx-auto mb-8 max-w-4xl text-sm text-gray-300 md:text-sm uppercase tracking-wider leading-relaxed">
            <span className="block md:hidden px-4">
              Experience unlimited entertainment<br />with over 20,000+ live channels<br />
              and 50,000+ VOD content in stunning<br />4K quality.
            </span>
            <span className="hidden md:block">
              Experience unlimited entertainment with over 20,000+ live channels
              and 50,000+ VOD content. Watch your favorite shows, movies, and
              sports in stunning 4K quality.
            </span>
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/212787736166?text=Hello!%20I%20am%20interested%20in%20starting%20a%20*Free%20Trial*%20for%20*Easy%20IPTV*."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-iptv-green px-6 py-2.5 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:bg-iptv-green-dark ring-4 ring-iptv-green/20"
            >
              Start Free Trial
            </a>
            <a
              href="#pricing"
              className="rounded-md border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-gray-900"
            >
              View Pricing
            </a>
          </div>
        </div>

        {/* Channel Logos Marquee */}
        <div className="mt-16 w-full max-w-5xl mx-auto overflow-hidden min-h-[48px] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <Marquee pauseOnHover className="[--duration:20s]">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={`logo-${i}`} className="flex h-12 w-24 shrink-0 items-center justify-center px-4">
                <Image
                  src={`/assets/channel4hero/${i}.svg`}
                  alt={`Premium IPTV Live Channel Partner ${i}`}
                  width={96}
                  height={48}
                  className="brightness-0 invert opacity-40 transition-opacity hover:opacity-100 max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
