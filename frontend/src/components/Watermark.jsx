export default function Watermark() {
  return (
    <div className="fixed top-[-5%] left-[-5%] z-0 pointer-events-none opacity-5">
      <img
        src="/dark.png"
        alt="Watermark"
        className="w-[800px] lg:w-[1200px] object-contain"
      />
    </div>
  );
}
