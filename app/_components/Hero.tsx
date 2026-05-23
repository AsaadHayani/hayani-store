"use client";

import { COOKIES } from "@/app/exports";
import Lottie from "lottie-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Hero = () => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  useEffect(() => {
    setIsLoggedIn(!!COOKIES.get("Bearer"));
  }, []);

  return (
    <section className="min-h-[calc(100vh-123px)] container mx-auto px-4 sm:px-0 grid place-content-center">
      <div className="md:grid md:grid-cols-2 md:items-center md:gap-4">
        <div className="text-center space-y-4 md:text-left">
          <h1 className="font-bold text-4xl">
            Hayani Store - Using MERN Stack By
            <span className="text-gradient"> Asaad Hayani</span>
          </h1>

          <p>
            Using Next.js, Typescript, React Query, Tailwind CSS, Express.js,
            MongoDB.
            <br />
            You can create, update, delete, and view products, categories,
            orders, and users.
          </p>

          <div className="flex justify-center md:justify-start items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link
                  className="bg-gradient my-btn text-white"
                  href="/dashboard"
                >
                  Dashboard
                </Link>
                <button
                  className="border-gradient"
                  onClick={() => {
                    COOKIES.remove("Bearer");
                    window.location.href = "/";
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="bg-gradient my-btn text-white" href="/login">
                  Login
                </Link>
                <Link
                  className="border-gradient rounded-md my-btn"
                  href="/register"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        <div className="hidden md:block">
          <Lottie
            animationData={require("../../public/hero.json")}
            loop
            autoplay
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
