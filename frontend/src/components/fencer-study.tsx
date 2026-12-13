import Image from "next/image";

export function FencerStudy() {
  return (
    <div className="fencer-mascot" aria-hidden="true">
      <div className="fencer-frame">
        <Image className="fencer-study" src="/fencer-comic.png" width={224} height={256} alt="" unoptimized priority />
      </div>
    </div>
  );
}
