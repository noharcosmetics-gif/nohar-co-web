export default function SectionHeading({ children }) {
  return (
    <div className="text-center">
      <h2 className="text-[22px] font-medium md:text-[28px]">{children}</h2>
      <div className="mx-auto mt-3 h-0.5 w-10 rounded-full bg-brand" />
    </div>
  );
}
