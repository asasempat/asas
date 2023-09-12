import {
  Box,
  Flex,
  Heading,
  ScaleFade,
  SimpleGrid,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Image from "next/image";
import { content } from "@/data/content";
import useLanguage from "@/store/language";
import { useInViewport } from "react-in-viewport";
import { useRef } from "react";
import Reveal from "@/components/Reveal";

const MarketProfile = () => {
  const { language } = useLanguage();
  const [isSmallestThan768] = useMediaQuery("(max-width: 1200px)");

  return (
    <SimpleGrid
      columns={{ base: 1, lg: 2 }}
      minH='50vh'
      alignItems='center'
      id='profile'>
      {!isSmallestThan768 && (
        <Image
          src='/market_profile.jpg'
          alt=''
          width={750}
          height={500}
          style={{
            width: "100%",
            marginInlineEnd: "auto",
            maxHeight: "900px",
            order: 1,
            objectFit: "cover",
          }}
        />
      )}

      <Box
        order='2'
        maxW={{ base: "550px", "2xl": "650px" }}
        marginInline='auto'>
        <Reveal>
          <Flex flexDir='column' justifyContent='center'>
            <Heading
              as='h2'
              marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
              fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
              {content[language].marketProfile.title.length > 0 && (
                <Flex
                  flexDir='row'
                  justifyContent={{ base: "center", lg: "flex-start" }}>
                  <Text color='asasRed' as='span'>
                    {content[language].marketProfile.title.slice(0, 1)}
                  </Text>
                  <Text color='asasBlack' as='span'>
                    {content[language].marketProfile.title.slice(1)}
                  </Text>
                </Flex>
              )}
            </Heading>
            {isSmallestThan768 && (
              <Image
                src='/market_profile.jpg'
                alt=''
                width={750}
                height={400}
                style={{
                  width: "100%",
                  height: "100%",
                  maxHeight: "400px",
                  objectFit: "cover",
                }}
              />
            )}
            <Box
              textAlign='justify'
              paddingInline={{ base: "1.5rem", lg: "0" }}>
              {content[language].marketProfile.description.length > 0 &&
                content[language].marketProfile.description.map(
                  (text, index) => (
                    <Text key={index} marginBlock='0.8rem' fontSize='1.15rem'>
                      {text}
                    </Text>
                  ),
                )}
            </Box>
          </Flex>
        </Reveal>
      </Box>
    </SimpleGrid>
  );
};

export default MarketProfile;
