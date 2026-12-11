import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiInstagram, SiThreads } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.5}>
                <div className="mb-4 flex items-center gap-4">
                  <div className="relative h-20 w-20 md:h-24 md:w-24 overflow-hidden rounded-full border-2 border-slate-300 dark:border-zinc-700 shadow-lg">
                    <img
                      src="/assets/profile.png"
                      alt="Foto Profil Syaifunnajah"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p
                    className={cn(
                      "font-medium text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default sm:text-xl md:text-xl bg-clip-text"
                    )}
                  >
                    Hi, I am
                  </p>
                </div>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      style={{ fontSize: "clamp(3rem, 5.2vw, 5rem)" }}
                      className={cn(
                        "-ml-[4px] my-2 leading-none text-slate-800 dark:text-white text-left",
                        "font-bold cursor-default text-edge-outline font-display"
                      )}
                    >
                      {config.author}
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    Welcome to my portfolio!
                  </TooltipContent>
                </Tooltip>
              </Blur>

              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-lg md:text-xl max-w-md leading-relaxed"
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
            </div>

            <div className="mt-8 flex flex-col gap-3 w-fit">
              <Link
                href="/assets/cv-syaifunnajah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Box animate={!isLoading} delay={2}>
                  <Button className="flex items-center gap-2 w-full">
                    <File size={24} />
                    <p>Resume / CV</p>
                  </Button>
                </Box>
              </Link>

              <div className="md:self-start flex flex-wrap gap-3">
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <Link href={"#contact"}>
                      <Button
                        variant={"outline"}
                        className="block w-full overflow-hidden"
                      >
                        Hire Me
                      </Button>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="bottom">
                    <p>Let&apos;s collaborate!</p>
                  </TooltipContent>
                </Tooltip>

                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="GitHub"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiGithub size={20} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="LinkedIn"
                  >
                    <Button variant={"outline"} size="icon">
                      <FaLinkedin size={20} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.instagram}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="Instagram"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiInstagram size={20} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.threads}
                    target="_blank"
                    className="cursor-can-hover"
                    aria-label="Threads"
                  >
                    <Button variant={"outline"} size="icon">
                      <SiThreads size={20} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;