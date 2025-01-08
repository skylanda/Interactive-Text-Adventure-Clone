import Link from "next/link";

/**
 * Logo component
 * @returns the logo
 */
export function Logo() {
  return (
    <div className="flex flex-shrink-0 items-center">
      <Link href="/" className="text-xl font-bold">
        Confinement - The Game
      </Link>
    </div>
  );
}
