import { IconHeart, IconPlus } from "@tabler/icons-react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="px-8 py-4">
      <div className="flex justify-between items-center">
        <Link
          href={"/"}
          className="text-emerald-300 text-xl font-bold hover:text-emerald-500 transition-colors duration-300"
        >
          ExcusePedia
        </Link>

        <div className="flex gap-4 justify-center items-center ">
          <Link
            href={"/saved-excuses"}
            className="text-emerald-300 text-lg font-semibold hover:text-emerald-900 transition-colors duration-300 p-2 rounded-full border-2 border-emerald-300 hover:bg-emerald-300"
            title="Liked Excuses"
          >
            <IconHeart />
          </Link>

          <Link
            href={"/submit-excuse"}
            className="text-emerald-300 text-lg font-semibold hover:text-emerald-900 transition-colors duration-300 p-2 rounded-full border-2 border-emerald-300 hover:bg-emerald-300"
            title="Submit Excuse"
          >
            <IconPlus />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
