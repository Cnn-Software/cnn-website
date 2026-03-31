
import CustomPillButton from "../ui/CustomPillButton";

const SiteInspectionCta = () => {
  return (
    <section className="py-20 bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Ready to see the estate? Book a free site inspection.
          </h2>

          <CustomPillButton
            href="/contact"
            text="Schedule Visit"
            className="rounded-none bg-background text-foreground hover:bg-accent hover:text-accent-foreground h-14 px-10 text-sm font-medium tracking-wide uppercase shrink-0 border"
          />
        </div>
      </div>
    </section>
  );
};

export default SiteInspectionCta;
