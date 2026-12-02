import { useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Header from "../components/Header";
import Button from "../components/Button";
import data from "../data/portfolio.json";
import { assetPath } from "../utils/assetPath";

const Resume = () => {
  const { name, showResume } = data;
  const router = useRouter();
  const resumeUrl = assetPath("/resume.pdf");

  useEffect(() => {
    if (!showResume) {
      router.push("/");
    }
  }, [router, showResume]);

  return (
    <>
      <Head>
        <title>{name} - Resume</title>
      </Head>
      {process.env.NODE_ENV === "development" && (
        <div className="fixed bottom-6 right-6">
          <Button onClick={() => router.push("/edit")} type={"primary"}>
            Edit Resume
          </Button>
        </div>
      )}
      <div className="container mx-auto mb-10">
        <Header isSubpage />
        <main className="mt-8">
          <div className="mb-4 flex justify-end">
            <a
              href={resumeUrl}
              className="rounded-lg bg-black px-4 py-2 text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-black dark:hover:bg-slate-200"
              download="resume.pdf"
            >
              Download PDF
            </a>
          </div>
          <iframe
            src={resumeUrl}
            title={`${name} resume`}
            className="h-[80vh] min-h-[500px] w-full rounded-lg border-0 shadow-sm"
          />
        </main>
      </div>
    </>
  );
};

export default Resume;
