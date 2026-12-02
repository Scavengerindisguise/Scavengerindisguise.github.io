import React from "react";
import Socials from "../Socials";
import Button from "../Button";
import data from "../../data/portfolio.json";

const Footer = ({}) => {
  const email = data.socials.find((social) => social.title === "Email");

  return (
    <>
      <div className="mt-10 laptop:mt-30 p-2 laptop:p-0">
        <div>
          <h1 className="text-2xl text-bold text-blue-700 dark:text-cyan-300">
            Contact.
          </h1>
          <div className="mt-10">
            <h1 className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl text-bold">
              LET&apos;S WORK
            </h1>
            <h1 className="text-3xl tablet:text-6xl laptop:text-6xl laptopl:text-8xl text-bold">
              TOGETHER
            </h1>
            <Button
              type="primary"
              onClick={() => email && email.link && window.open(email.link)}
            >
              Schedule a call
            </Button>
            <div className="mt-10">
              <Socials />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
