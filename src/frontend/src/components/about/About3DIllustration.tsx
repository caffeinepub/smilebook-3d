import { Suspense, lazy } from 'react';

const HeroClinicScene = lazy(() => import('../three/HeroClinicScene'));

export default function About3DIllustration() {
  return (
    <section className="py-16">
      <div className="container max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Advanced 3D Technology</h2>
          <p className="text-muted-foreground">
            Experience the future of dentistry with our state-of-the-art 3D imaging and treatment planning
          </p>
        </div>

        <div className="h-[400px] rounded-lg overflow-hidden border bg-muted/30">
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-muted-foreground">Loading 3D visualization...</p>
            </div>
          }>
            <HeroClinicScene />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
