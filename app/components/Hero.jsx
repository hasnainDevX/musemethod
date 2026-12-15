import React from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import logo from "../assets/brand/logo.png";

const Hero = () => {
  return (
    <>
      {/* Fixed background video (behind-the-scenes shoot), pinned to the
          viewport so it doesn't scroll */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-black">
        <video
          src="/videos/bts-archway-shoot-bg.mp4"
          poster="/videos/bts-archway-shoot-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <section
        id="home"
        className="relative flex h-[calc(100svh-36px)] min-h-[650px] w-full flex-col overflow-hidden"
      >
        {/* Navigation */}
        <nav className="absolute top-0 left-0 z-20 flex w-full items-center justify-between px-8 py-6 md:px-14">
          <Image
            src={logo}
            alt="Muse Method"
            width={100}
            height={100}
            priority
            className="h-20 w-20 object-contain"
          />

          <div className="hidden items-center gap-12 font-body text-xs tracking-wider text-light md:flex">
            <Link href="#home">HOME</Link>
            <Link href="#about">ABOUT</Link>
            <Link href="#services">SERVICES</Link>
            <Link href="#portfolio">PORTFOLIO</Link>
            <Link href="#inquire">INQUIRE</Link>
          </div>
        </nav>

        {/* Center Content */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 pb-16 text-center">
          <h1 className="font-display text-5xl font-normal leading-tight tracking-tight text-light">
            For The Brands Who Want More
          </h1>

          <p className="mt-3 max-w-2xl font-body text-xs uppercase leading-relaxed tracking-wide text-light md:text-base">
            Social Media Management & Content
            <br className="hidden sm:block" />
            Creation for Beauty, Fashion & Lifestyle Brands
          </p>

          <Button href="#inquire" className="mt-8">
            Work with us
          </Button>
        </div>

        {/* Oversized Brand Typography */}
        <div className="absolute -bottom-[5%] left-0 z-10 w-full overflow-hidden pointer-events-none">
          <p className="mb-0 whitespace-nowrap text-center font-display text-[clamp(5rem,15vw,15rem)] italic font-normal leading-[0.85] tracking-tight text-light">
            Muse Method
          </p>
        </div>
      </section>
    </>
  );
};

export default Hero;