
import Image from "next/image";
import { FiMail, FiMapPin } from "react-icons/fi";
import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function IDCardContent() {
  return (
    <div className="relative w-[260px] overflow-hidden rounded-2xl border border-[#A52D50]/20 bg-white shadow-2xl shadow-[#351525]/20 select-none">

      {/* Top branding */}
      <div className="bg-[#A52D50] px-5 py-4 text-white">
        <p className="text-[10px] font-semibold tracking-[3px]">
          PERSONAL IDENTITY
        </p>
        <h3 className="mt-1 text-lg font-bold">
          DEVELOPER CARD
        </h3>
      </div>

      {/* Profile */}
      <div className="px-5 pb-5 pt-6">
        <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-xl border-4 border-[#D49AAA]/40 bg-[#F5F5F5]">
          <Image
            src="/images/profile.png"
            alt="Siam Sheikh"
            width={112}
            height={112}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-4 text-center">
          <h2 className="text-xl font-bold text-[#351525]">
            Siam Sheikh
          </h2>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#A52D50]">
            Software Engineer
          </p>
        </div>

        <div className="my-5 h-px bg-[#351525]/10" />

        <div className="space-y-3 text-xs text-[#351525]/70">
          <div className="flex items-center gap-2">
            <FiMail size={14} className="text-[#A52D50]" />
            <span>siamsheikh2m02@gmail.com</span>
          </div>

          <div className="flex items-center gap-2">
            <FiMapPin size={14} className="text-[#A52D50]" />
            <span>Bangladesh</span>
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-4 text-[#A52D50]">
          <FaGithub size={19} />
          <FaLinkedin size={19} />
        </div>
      </div>

      <div className="bg-[#351525] py-2 text-center text-[9px] tracking-[2px] text-white">
        SIAM SHEIKH • DEVELOPER
      </div>

      {/* Card attachment point */}
      <div className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#A52D50] bg-white" />
    </div>
  );
}
