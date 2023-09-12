import { content } from "@/data/content";
import { shippment } from "@/data/support";
import useLanguage from "@/store/language";
import { Center, Container, Flex, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const Shipment = () => {
  const { language } = useLanguage();
  return (
    <Container
      maxW='1200px'
      marginInline='auto'
      marginBlockStart='4rem'
      marginBlockEnd='3rem'>
      <Center flexDir='column'>
        <Heading
          as='h2'
          marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
          fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
          {content[language].shipment.title.length > 0 && (
            <Flex flexDir='row' marginBlockEnd='2rem' justifyContent='center'>
              <Text color='asasRed' as='span'>
                {content[language].shipment.title.slice(0, 1)}
              </Text>
              <Text color='asasBlack' as='span'>
                {content[language].shipment.title.slice(1)}
              </Text>
            </Flex>
          )}
        </Heading>
        <Reveal>
          <Center
            gap='2rem'
            flexDir={{ base: "column", lg: "row" }}
            alignItems='center'>
            {shippment.map((shipment, index) => (
              <Image
                key={index}
                src={shipment}
                alt='Logo Shipment'
                width={280}
                height={120}
                style={{
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            ))}
          </Center>
        </Reveal>
      </Center>
    </Container>
  );
};

export default Shipment;
