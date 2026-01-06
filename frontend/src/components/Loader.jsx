import { useProgress } from "@react-three/drei";

export default function Loader() {
  const { progress } = useProgress();
  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center">
      <h2 className="text-[20vw] font-black italic tracking-tighter leading-none">
        {Math.round(progress)}%
      </h2>
      <p className="font-bold uppercase tracking-widest mt-4">
        Loading Experience
      </p>
    </div>
  );
}
