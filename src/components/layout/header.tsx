import Image from "next/image";
import Link from "next/link";
import { CitySearch } from "@/components/city-search";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 items-center justify-between gap-2 px-4">
        <Link
          href="/"
          className="flex items-center gap-1 rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:gap-3"
        >
          <Image
            src="/logo.png"
            alt=""
            width={80}
            height={80}
            loading="eager"
            className="size-12 object-contain md:size-16"
          />
          <span className="bg-brand-gradient bg-clip-text font-display text-xl font-bold text-transparent max-[380px]:sr-only md:text-3xl">
            SKYERIX
          </span>
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <CitySearch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
