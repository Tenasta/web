import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { Identity, Pitch } from "./artwork";
import { Theme } from "./controls";
import { Formation } from "./formation";
import { openingOrbit, studioMark } from "./mark.mjs";

export default function Home() {
  return (
    <div className="wrap">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <Identity />
        <Theme />
      </header>
      <main id="main" className="hero">
        <div className="pitch">
          <Pitch />
          <a className="email" id="contact" href="mailto:nick@tenasta.com">
            <Mail size={21} strokeWidth={1.8} aria-hidden />
            nick@tenasta.com
          </a>
        </div>
        <Formation
          opening={
            <svg
              className="opening"
              viewBox="-165 -165 330 330"
              aria-hidden="true"
              dangerouslySetInnerHTML={{ __html: openingOrbit() }}
            />
          }
        >
          <svg
            className="still"
            viewBox="-165 -165 330 330"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: studioMark(false) }}
          />
        </Formation>
      </main>
      <footer>
        <span className="company">
          <Image
            src="/images/tenasta-monogram.svg"
            width={18}
            height={25}
            alt=""
          />
          Tenasta Ltd
        </span>
        <span className="location">
          Working remotely with teams in London and around the world.
        </span>
        <nav aria-label="More from Nick">
          <a href="https://www.linkedin.com/in/nicholas-martin-kruck">
            LinkedIn <ArrowUpRight aria-hidden />
          </a>
          <a href="https://github.com/nickmartink">
            GitHub <ArrowUpRight aria-hidden />
          </a>
        </nav>
      </footer>
    </div>
  );
}
