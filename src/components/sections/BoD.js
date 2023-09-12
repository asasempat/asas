import { content } from "@/data/content";
import useLanguage from "@/store/language";
import { Box, Center, Container, Flex, Heading, Text } from "@chakra-ui/react";
import Reveal from "@/components/Reveal";

const BoD = () => {
  const { language } = useLanguage();
  return (
    <Container maxW='1200px' marginInline='auto' marginBlock='4rem' id='bod'>
      <Center flexDir='column'>
        <Heading
          as='h2'
          marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
          fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
          {content[language].bod.title.length > 0 && (
            <Flex
              flexDir='row'
              marginBlockEnd={{ base: "1.4rem", lg: "2rem" }}
              justifyContent='center'>
              <Text color='asasRed' as='span'>
                {content[language].bod.title.slice(0, 1)}
              </Text>
              <Text color='asasBlack' as='span'>
                {content[language].bod.title.slice(1)}
              </Text>
            </Flex>
          )}
        </Heading>
        <Reveal>
          <Flex
            justifyContent='space-evenly'
            width='100%'
            gap='1rem'
            flexDir={{ base: "column", lg: "row" }}>
            {content[language].bod.description.length > 0 &&
              content[language].bod.description.map((desc, index) => (
                <Box
                  key={index}
                  border='3px solid red'
                  width='500px'
                  maxW='100%'
                  paddingBlock='1.5rem'
                  textAlign='center'>
                  <Heading as='h5' fontSize={{ base: "1.2rem", lg: "1.5rem" }}>
                    {desc.name}
                  </Heading>
                  <Text fontSize={{ base: "1rem", lg: "1.2rem" }}>
                    {desc.position}
                  </Text>
                </Box>
              ))}
          </Flex>
        </Reveal>
      </Center>
    </Container>
  );
};

export default BoD;
