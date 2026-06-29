import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-surface-container-low w-full py-12 px-8 mt-auto border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto gap-8">
        <div className="font-headline text-lg font-semibold text-primary">
          Alexandria AI Cafe
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <Link
            className="font-body text-sm text-on-surface-variant hover:underline decoration-tertiary transition-all duration-200"
            href="#"
          >
            Privacy Policy
          </Link>
          <Link
            className="font-body text-sm text-on-surface-variant hover:underline decoration-tertiary transition-all duration-200"
            href="/lab"
          >
            Flavor Science
          </Link>
          <Link
            className="font-body text-sm text-on-surface-variant hover:underline decoration-tertiary transition-all duration-200"
            href="#"
          >
            Press Kit
          </Link>
          <Link
            className="font-body text-sm text-on-surface-variant hover:underline decoration-tertiary transition-all duration-200"
            href="#"
          >
            Contact
          </Link>
        </div>
        <div className="font-body text-sm text-on-surface-variant">
          © {new Date().getFullYear()} Alexandria AI Cafe. The Digital Curator.
        </div>
      </div>
    </footer>
  );
}
