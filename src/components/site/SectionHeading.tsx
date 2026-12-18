const SectionHeading = ({ title, sub, light = false }: { title: string; sub?: string; light?: boolean }) => (
  <div className="text-center mb-12 max-w-3xl mx-auto">
    <h2 className={`text-h2 mb-4 ${light ? "text-white" : "text-professional-navy"}`}>{title}</h2>
    {sub && <p className={`text-body ${light ? "text-white/80" : "text-blue-gray"}`}>{sub}</p>}
  </div>
);
export default SectionHeading;
