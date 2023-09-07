import Banner from "@/components/sections/Banner";
import Navbar from "@/components/Navbar";
import { Box, Text } from "@chakra-ui/react";
import Head from "next/head";
import About from "@/components/sections/About";
import MarketProfile from "@/components/sections/MarketProfile";

export default function Home() {
  return (
    <>
      <Head>
        <title>Asas Empat Saudara</title>
        <meta name='description' content='' />
        <meta name='viewport' content='width=device-width, initial-scale=1' />
        <link rel='icon' href='/favicon.ico' />
      </Head>
      <Box>
        <Navbar />
        <Banner />
        <About />
        <MarketProfile />
      </Box>
    </>
  );
}
