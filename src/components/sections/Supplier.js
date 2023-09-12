import { content } from "@/data/content";
import { suppliers } from "@/data/support";
import useLanguage from "@/store/language";
import { Center, Container, Flex, Heading, Text, Box } from "@chakra-ui/react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
const Supplier = () => {
  const { language } = useLanguage();
  return (
    <Container
      maxW='1400px'
      marginInline='auto'
      marginBlockStart='2rem'
      marginBlockEnd='3rem'>
      <Center flexDir='column'>
        <Heading
          as='h2'
          marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
          fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
          {content[language].supplier.title.length > 0 && (
            <Flex flexDir='row' marginBlockEnd='2rem' justifyContent='center'>
              <Text color='asasRed' as='span'>
                {content[language].supplier.title.slice(0, 1)}
              </Text>
              <Text color='asasBlack' as='span'>
                {content[language].supplier.title.slice(1)}
              </Text>
            </Flex>
          )}
        </Heading>
        <Center gap='2rem' flexDir={{ base: "column", lg: "row" }}>
          {suppliers.map((supplier, index) => (
            <Box key={index}>
              <Reveal>
                <Image
                  src={supplier}
                  alt='Logo Supplier'
                  width={280}
                  height={120}
                  style={{
                    maxWidth: "100%",
                    width: "100%",
                    height: "80px",
                    objectFit: "contain",
                  }}
                />
              </Reveal>
            </Box>
          ))}
        </Center>
      </Center>
    </Container>
  );
};

export default Supplier;
