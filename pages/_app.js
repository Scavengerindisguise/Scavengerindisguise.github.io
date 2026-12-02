import "../styles/globals.css";
import Head from "next/head";
import { ThemeProvider } from "next-themes";
import { assetPath } from "../utils/assetPath";

const App = ({ Component, pageProps }) => {
  return (
    <ThemeProvider attribute="class">
      <>
        <Head>
          <link rel="icon" href={assetPath("/favicon.ico")} />
        </Head>
        <Component {...pageProps} />
      </>
    </ThemeProvider>
  );
};

export default App;
