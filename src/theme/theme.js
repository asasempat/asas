import { extendTheme } from "@chakra-ui/react";
import { Poppins } from "next/font/google";

const nextFont = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const theme = extendTheme({
  fonts: {
    heading: nextFont.style.fontFamily,
    body: nextFont.style.fontFamily,
  },
  colors: {
    asasBlack: "#090909",
    asasGray: "#ADADAD",
    asasRed: "#D71920",
  },
});

export default theme;
