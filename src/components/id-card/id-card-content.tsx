import Image from "next/image";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function IDCardContent() {
  return (
    <div className="relative w-[260px] select-none overflow-hidden rounded-2xl border border-[#E9DCE1] bg-white shadow-[0_20px_50px_rgba(53,21,37,0.12)]">
      {/* Top branding */}
      <div className="bg-[#A52D50] px-5 py-4 text-white">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-white/85">
          PERSONAL IDENTITY
        </p>
        <h3 className="mt-1 text-lg font-bold tracking-tight">
          Developer Card
        </h3>
      </div>

      {/* Profile */}
      <div className="px-5 pb-5 pt-6">
        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border-4 border-[#D49AAA]/40 bg-[#F5F5F5]">
          <Image
            src="/images/profile.png"
            alt="Siam Sheikh portrait"
            width={112}
            height={112}
            priority
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-4 text-center">
          <h2 className="text-xl font-bold text-[#351525]">
            Siam Sheikh
          </h2>
          <p className="mt-1 text-xs font-semibold tracking-wide text-[#A52D50]">
            Software Engineer
          </p>
        </div>

        <div className="my-5 h-px bg-[#E9DCE1]" />

        <div className="space-y-2.5 text-xs text-[#351525]/75">
          <div className="flex items-center gap-2.5">
            <FiMail size={14} className="shrink-0 text-[#A52D50]" />
            <span className="truncate">siamsheikh2m02@gmail.com</span>
          </div>

          <div className="flex items-center gap-2.5">
            <FiMapPin size={14} className="shrink-0 text-[#A52D50]" />
            <span>Bangladesh</span>
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-4 text-[#A52D50]/80" aria-hidden="true">
          <FaGithub size={18} />
          <FaLinkedin size={18} />
        </div>
      </div>

      <div className="bg-[#351525] py-2 text-center text-[10px] font-medium tracking-[0.14em] text-white/90">
        SIAM SHEIKH • DEVELOPER
      </div>

      {/* Card attachment point */}
      <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#A52D50] bg-white" />
    </div>
  );
}
