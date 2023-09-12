import { content } from "@/data/content";
import { customers } from "@/data/support";
import useLanguage from "@/store/language";
import {
  Box,
  Center,
  Container,
  Flex,
  Heading,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import Image from "next/image";
import React from "react";
import Reveal from "@/components/Reveal";

const Customers = () => {
  const { language } = useLanguage();
  return (
    <Container
      paddingBlock='3rem'
      marginInline='auto'
      textAlign='center'
      id='customers'
      maxW='1200px'>
      <Heading
        as='h2'
        marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
        fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
        {content[language].customer.title.length > 0 && (
          <Flex
            flexDir='row'
            marginBlockEnd={{ base: "1.4rem", lg: "2rem" }}
            justifyContent='center'>
            <Text color='asasRed' as='span'>
              {content[language].customer.title.slice(0, 1)}
            </Text>
            <Text color='asasBlack' as='span'>
              {content[language].customer.title.slice(1)}
            </Text>
          </Flex>
        )}
      </Heading>
      <SimpleGrid
        columns={{ base: 1, lg: 2 }}
        paddingBlockStart='1rem'
        justifyItems='center'>
        <Box>
          <Heading
            as='h2'
            fontWeight='500'
            marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
            fontSize={{ base: "1.6rem", lg: "2.2rem" }}>
            {content[language].customer.subtitleOne.length > 0 && (
              <Flex flexDir='row' marginBlockEnd='2rem' justifyContent='center'>
                <Text color='asasRed' as='span'>
                  {content[language].customer.subtitleOne.slice(0, 1)}
                </Text>
                <Text color='asasBlack' as='span'>
                  {content[language].customer.subtitleOne.slice(1)}
                </Text>
              </Flex>
            )}
          </Heading>

          <Reveal>
            <SimpleGrid
              columns={{ base: 2, md: 2, lg: 4 }}
              gap='1rem'
              justifyItems='center'>
              {customers.domestic.map((customer, index) => (
                <Image
                  key={index}
                  src={customer}
                  alt='Logo Customer'
                  width={120}
                  height={80}
                  style={{
                    maxWidth: "100%",
                    width: "100%",
                    height: "90px",
                    objectFit: "contain",
                  }}
                />
              ))}
            </SimpleGrid>
          </Reveal>
        </Box>
        <Box marginBlockStart={{ base: "2rem", lg: "0" }}>
          <Heading
            as='h2'
            fontWeight='500'
            marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
            fontSize={{ base: "1.6rem", lg: "2.2rem" }}>
            {content[language].customer.subtitleTwo.length > 0 && (
              <Flex flexDir='row' marginBlockEnd='2rem' justifyContent='center'>
                <Text color='asasRed' as='span'>
                  {content[language].customer.subtitleTwo.slice(0, 1)}
                </Text>
                <Text color='asasBlack' as='span'>
                  {content[language].customer.subtitleTwo.slice(1)}
                </Text>
              </Flex>
            )}
          </Heading>
          <Reveal>
            <SimpleGrid
              gap='0.5rem'
              columns={{ base: 2, md: 2, lg: 3 }}
              justifyItems='center'>
              {customers.export.map((customer, index) => (
                <Image
                  key={index}
                  src={customer}
                  alt='Logo Customer'
                  width={150}
                  height={80}
                  style={{
                    maxWidth: "100%",
                    width: "120px",
                    height: "90px",
                    objectFit: "contain",
                  }}
                />
              ))}
            </SimpleGrid>
          </Reveal>
        </Box>
      </SimpleGrid>
    </Container>
  );
};

export default Customers;
