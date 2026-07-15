import { Helmet } from 'react-helmet-async';
import { GlowButton } from '@/components/ui/GlowButton';

export const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found — Valarinz Autos</title>
      </Helmet>
      <section className="flex min-h-screen items-center justify-center bg-dark px-6">
        <div className="relative text-center">
          {/* Background watermark */}
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-clash text-[12rem] font-bold text-white/[0.03] md:text-[20rem]">
            404
          </span>

          {/* Content */}
          <div className="relative z-10">
            <h1 className="font-clash text-4xl font-bold text-white md:text-5xl">
              Page Not Found
            </h1>
            <p className="mx-auto mt-4 max-w-md font-inter text-base text-neutral">
              The road you&apos;re looking for doesn&apos;t exist.
            </p>
            <div className="mt-8">
              <GlowButton to="/">Back to Home</GlowButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
