import Image from "next/image";
import { Link } from "@/i18n/navigation";

type Props = {
  image: string;
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  alt: string;
};

export function EditorialImage({ image, eyebrow, title, body, cta, alt }: Props) {
  return (
    <section id="marbella" className="relative min-h-[520px] scroll-mt-14 overflow-hidden bg-rock md:min-h-[68vh]">
      <div className="reveal-clip absolute inset-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 flex min-h-[520px] items-end md:min-h-[68vh]">
        <div className="mx-auto w-full max-w-7xl px-5 pb-14 md:px-10 md:pb-18 lg:px-12">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(3.2rem,7vw,6rem)] font-semibold uppercase leading-[0.9] text-white [text-wrap:balance]">
              {title}
            </h2>
            <p
              className="mt-5 inline-block max-w-2xl rounded-lg bg-black/45 px-4 py-3 text-base leading-relaxed text-white/90 md:text-lg"
              style={{ boxShadow: "0 0 40px 32px rgba(0,0,0,0.45)" }}
            >
              {body}
            </p>
            <Link
              href="/contacto"
              className="mt-8 inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink transition hover:bg-signal hover:text-white"
              data-cursor="expand"
              prefetch={false}
            >
              {cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
