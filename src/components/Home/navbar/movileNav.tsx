import { navLinks } from "@/constant/constants";
import Link from "next/link";
import { CgClose } from "react-icons/cg";

export default function MobileNav({
  showNav,
  onClose,
}: {
  showNav: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/70 z-[1040] transition-opacity duration-300 ${
          showNav ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[45%] xs:[40%] sm:w-[35%] md:w-[20%] bg-rose-900 text-white flex flex-col justify-center space-y-6 z-[1050] p-6 shadow-xl transition-transform duration-300 ${
          showNav ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Close button */}
        <CgClose
          onClick={onClose}
          className="absolute top-4 right-4 sm:w-8 sm:h-8 w-6 h-6 cursor-pointer hover:scale-110 transition"
        />

        {/* Links */}
        <nav className="flex flex-col items-center sm:items-start gap-4 mt-10">
          {navLinks.map((item) => (
            <Link key={item.id} href={item.url} onClick={onClose}>
              <p className="text-lg sm:text-xl font-medium hover:text-rose-300 border-b border-white/40 w-fit pb-1 transition">
                {item.label}
              </p>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
