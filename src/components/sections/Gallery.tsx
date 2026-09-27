import { gallery } from "@/content/site";
import { useI18n } from "@/lib/i18n";

export function Gallery() {
  const { lang } = useI18n();
  const cardRatios = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[16/11]"];

  return (
    <section className="section-pad">
      <div className="container-luxury">
        <div className="reveal max-w-2xl mb-16">
          <div className="flex items-center gap-3 mb-6"><span className="hairline" /><span className="eyebrow">08 — {lang === "ar" ? "معرض" : "Gallery"}</span></div>
          <h2 className="heading-display text-4xl md:text-5xl">Field <span className="italic gold-text">notes</span> &amp; finished work.</h2>
        </div>

        <div className="columns-1 sm:columns-2 xl:columns-3 gap-4 [column-fill:_balance]">
          {gallery.map((src, i) => (
            <div
              key={i}
              className={`${cardRatios[i % cardRatios.length]} reveal group relative mb-4 break-inside-avoid overflow-hidden rounded-[1.4rem] border border-white/10 bg-secondary shadow-[0_28px_80px_-34px_rgba(0,0,0,0.55)]`}
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <img
                src={src}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.04] group-hover:brightness-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
