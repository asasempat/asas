import {
  Box,
  ScaleFade,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import Image from "next/image";
import { content } from "@/data/content";
import useLanguage from "@/store/language";
import Reveal from "@/components/Reveal";

const About = () => {
  const { language } = useLanguage();
  const [isSmallestThan768] = useMediaQuery("(max-width: 1200px)");
  return (
    <SimpleGrid
      columns={{ base: 1, lg: 2 }}
      minH='50vh'
      alignItems='center'
      id='about'>
      {!isSmallestThan768 && (
        <Image
          src='/about.jpg'
          alt=''
          width={750}
          height={500}
          style={{
            width: "100%",
            marginInlineStart: "auto",
            maxHeight: "900px",
            order: 2,
            objectFit: "cover",
          }}
        />
      )}

      <Box
        order='1'
        maxW={{ base: "550px", "2xl": "650px" }}
        marginInline='auto'>
        <Reveal>
          <Flex flexDir='column' justifyContent='center'>
            <Heading
              as='h2'
              marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
              fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
              {content[language].about.title.length > 0 && (
                <Flex
                  flexDir='row'
                  justifyContent={{ base: "center", lg: "flex-start" }}>
                  <Text color='asasRed' as='span'>
                    {content[language].about.title.slice(0, 1)}
                  </Text>
                  <Text color='asasBlack' as='span'>
                    {content[language].about.title.slice(1)}
                  </Text>
                </Flex>
              )}
            </Heading>
            {isSmallestThan768 && (
              <Image
                src='/about.jpg'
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
              {content[language].about.description.length > 0 &&
                content[language].about.description.map((text, index) => (
                  <Text key={index} marginBlock='0.8rem' fontSize='1.15rem'>
                    {text}
                  </Text>
                ))}
            </Box>
          </Flex>
        </Reveal>
      </Box>
    </SimpleGrid>
  );
};

export default About;
