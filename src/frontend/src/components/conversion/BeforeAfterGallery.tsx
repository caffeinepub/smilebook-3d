import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import FloatingWindow from '../effects/FloatingWindow';

export default function BeforeAfterGallery() {
  return (
    <section className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Smile Transformations</h2>
          <p className="text-muted-foreground">See the amazing results we've achieved for our patients</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <FloatingWindow intensity="medium">
            <Card className="floating-window-shadow">
              <CardHeader>
                <CardTitle className="text-center">Before</CardTitle>
              </CardHeader>
              <CardContent>
                <img
                  src="/assets/generated/smile-before.dim_1200x800.png"
                  alt="Before dental treatment"
                  className="w-full h-auto rounded-lg"
                />
              </CardContent>
            </Card>
          </FloatingWindow>

          <FloatingWindow intensity="medium">
            <Card className="floating-window-shadow">
              <CardHeader>
                <CardTitle className="text-center">After</CardTitle>
              </CardHeader>
              <CardContent>
                <img
                  src="/assets/generated/smile-after.dim_1200x800.png"
                  alt="After dental treatment"
                  className="w-full h-auto rounded-lg"
                />
              </CardContent>
            </Card>
          </FloatingWindow>
        </div>
      </div>
    </section>
  );
}
