import { Popover } from "@headlessui/react";
import { useTheme } from "next-themes";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Button from "../Button";
import { assetPath } from "../../utils/assetPath";
// Local Data
import data from "../../data/portfolio.json";

const Header = ({
  handleWorkScroll,
  handleServicesScroll,
  handleAboutScroll,
  handleContactScroll,
  isSubpage,
}) => {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const { name, showResume } = data;
  const scrollToContact = () => {
    if (handleContactScroll) {
      handleContactScroll();
    } else {
      router.push("/#contact");
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <Popover
        className="block tablet:hidden sticky top-0 z-20 mt-5 bg-white dark:bg-black"
      >
        {({ open }) => (
          <>
            <div className="flex items-center justify-between p-2 laptop:p-0">
              <h1
                onClick={() => router.push("/")}
                className="font-medium p-2 laptop:p-0"
              >
                {name}.
              </h1>

              <div className="flex items-center">
                {data.darkMode && (
                  <Button
                    onClick={() =>
                      setTheme(theme === "dark" ? "light" : "dark")
                    }
                  >
                    <img
                      className="h-6"
                      src={assetPath(
                        `/images/${theme === "dark" ? "moon.svg" : "sun.svg"}`
                      )}
                    ></img>
                  </Button>
                )}

                <Popover.Button>
                  <img
                    className="h-5"
                    src={assetPath(
                      `/images/${
                        !open
                          ? theme === "dark"
                            ? "menu-white.svg"
                            : "menu.svg"
                          : theme === "light"
                          ? "cancel.svg"
                          : "cancel-white.svg"
                      }`
                    )}
                  ></img>
                </Popover.Button>
              </div>
            </div>
            <Popover.Panel
              className="absolute right-0 z-10 w-11/12 p-4 bg-white dark:bg-slate-800 shadow-md rounded-md"
            >
              {!isSubpage ? (
                <div className="grid grid-cols-1">
                  <Button onClick={handleWorkScroll}>Current Work</Button>
                  <Button onClick={handleServicesScroll}>Services</Button>
                  <Button onClick={handleAboutScroll}>About</Button>
                  {showResume && (
                    <Button onClick={() => router.push("/resume")}>
                      Resume
                    </Button>
                  )}

                  <Button onClick={scrollToContact}>Contact</Button>
                </div>
              ) : (
                <div className="grid grid-cols-1">
                  <Button onClick={() => router.push("/")} classes="first:ml-1">
                    Home
                  </Button>
                  {showResume && (
                    <Button
                      onClick={() => router.push("/resume")}
                      classes="first:ml-1"
                    >
                      Resume
                    </Button>
                  )}

                  <Button onClick={scrollToContact}>Contact</Button>
                </div>
              )}
            </Popover.Panel>
          </>
        )}
      </Popover>
      <div
        className="mt-10 hidden flex-row items-center justify-between sticky bg-white dark:bg-black dark:text-white top-0 z-10 tablet:flex"
      >
        <h1
          onClick={() => router.push("/")}
          className="font-medium cursor-pointer mob:p-2 laptop:p-0"
        >
          {name}.
        </h1>
        {!isSubpage ? (
          <div className="flex">
            <Button onClick={handleWorkScroll}>Current Work</Button>
            <Button onClick={handleServicesScroll}>Services</Button>
            <Button onClick={handleAboutScroll}>About</Button>
            {showResume && (
              <Button
                onClick={() => router.push("/resume")}
                classes="first:ml-1"
              >
                Resume
              </Button>
            )}

            <Button onClick={scrollToContact}>Contact</Button>
            {mounted && theme && data.darkMode && (
              <Button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <img
                  className="h-6"
                  src={assetPath(
                    `/images/${theme === "dark" ? "moon.svg" : "sun.svg"}`
                  )}
                ></img>
              </Button>
            )}
          </div>
        ) : (
          <div className="flex">
            <Button onClick={() => router.push("/")}>Home</Button>
            {showResume && (
              <Button
                onClick={() => router.push("/resume")}
                classes="first:ml-1"
              >
                Resume
              </Button>
            )}

            <Button onClick={scrollToContact}>Contact</Button>

            {mounted && theme && data.darkMode && (
              <Button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                <img
                  className="h-6"
                  src={assetPath(
                    `/images/${theme === "dark" ? "moon.svg" : "sun.svg"}`
                  )}
                ></img>
              </Button>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default Header;
