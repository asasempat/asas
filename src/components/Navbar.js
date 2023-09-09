import { content } from "@/data/content";
import useLanguage from "@/store/language";
import {
  Box,
  Container,
  Flex,
  Select,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const ListNavbar = ({ direction, handleRemoveActiveMenu, setActiveMenu }) => {
  const { language, changeLanguage } = useLanguage();

  const handleChangeLanguage = (e) => {
    changeLanguage(e.target.value);
    setActiveMenu(false);
  };

  return (
    <Flex
      gap='1rem'
      flexDir={direction}
      alignItems={direction === "row" && "center"}
      bgColor={direction === "row" ? "transparent" : "asasBlack"}
      width={direction === "column" && "100%"}
      padding={direction === "column" ? "1rem 2rem" : "0"}>
      {content[language].nav.map((navlist, index) => (
        <Link key={index} href={navlist.link} onClick={handleRemoveActiveMenu}>
          <Text color='white' width='100%' _hover={{ color: "asasRed" }}>
            {navlist.title}
          </Text>
        </Link>
      ))}
      <Select
        defaultValue='en'
        onChange={handleChangeLanguage}
        value={language}
        marginLeft='-1rem'
        color='white'
        border='none'
        outline='none'
        width={direction === "row" && "max-content"}
        _focusVisible={{ boxShadow: "none" }}
        _hover={{ outline: "none" }}
        _focus={{ outline: "none" }}
        colorScheme='blackAlpha'
        sx={{
          "option::hover": {
            backgroundColor: "black",
          },
        }}>
        <option value='en' style={{ color: "black" }}>
          EN
        </option>
        <option value='id' style={{ color: "black" }}>
          ID
        </option>
      </Select>
    </Flex>
  );
};

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(false);
  const [isSmallestThan800] = useMediaQuery("(max-width: 768px)");
  const [stateScrollDown, setStateScrollDown] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 0) {
        setStateScrollDown(true);
      } else {
        setStateScrollDown(false);
      }
    });
  }, []);

  const showNavbar = () => {
    setActiveMenu(!activeMenu);
  };

  const handleRemoveActiveMenu = (e) => {
    setActiveMenu(false);
    let anchorlinks = document.querySelectorAll('a[href^="#"]');

    for (let item of anchorlinks) {
      item.addEventListener("click", (e) => {
        let hashval = item.getAttribute("href");
        let target = document.querySelector(hashval);
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        history.pushState(null, null, hashval);
        e.preventDefault();
      });
    }
  };

  return (
    <Box
      position='fixed'
      top='0'
      left='0'
      right='0'
      zIndex='2'
      bgColor={stateScrollDown ? "blackAlpha.700" : "transparent"}
      paddingBlock='0.5rem'>
      <Container maxW={{ xl: "1200px", "2xl": "1400px" }}>
        <Flex alignItems='center' height='60px' justifyContent='space-between'>
          <Image
            src={stateScrollDown ? "/logo_master_red.png" : "/logo_asas.png"}
            alt='Logo Asas'
            width={50}
            height={51}
            style={{ objectFit: "contain", width: "auto", height: "51px" }}
          />
          {isSmallestThan800 ? (
            <Box onClick={showNavbar}>
              <Image
                src='/hamburger.png'
                alt='Menu Hamburger'
                width={30}
                height={30}
                style={{ objectFit: "cover", height: "auto" }}
              />
            </Box>
          ) : (
            <ListNavbar direction='row' />
          )}
        </Flex>
      </Container>
      {activeMenu && (
        <ListNavbar
          direction='column'
          handleRemoveActiveMenu={handleRemoveActiveMenu}
          setActiveMenu={setActiveMenu}
        />
      )}
    </Box>
  );
};

export default Navbar;
