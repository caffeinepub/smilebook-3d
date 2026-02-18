export default function InsuranceLogos() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Insurance Partners</h2>
          <p className="text-muted-foreground">We work with major insurance providers</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <img
            src="/assets/generated/insurance-logos.dim_1600x400.png"
            alt="Insurance partner logos"
            className="w-full h-auto opacity-70 hover:opacity-100 transition-opacity"
          />
        </div>
      </div>
    </section>
  );
}
