import Link from "next/link";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import FilmHero from "@/components/FilmHero";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <FilmHero film="logo" alt="The Orbit SoftLab mark with a small planet circling it" title="This page drifted off" text="The address may have changed, or the page is gone. These will get you back.">
      <Link href="/" className="btn btn-primary">
        Go to the home page <ArrowRight size={19} />
      </Link>
      <Link href="/work" className="btn btn-outline">
        See the work
      </Link>
    </FilmHero>
  );
}
