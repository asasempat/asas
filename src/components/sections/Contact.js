import {
  Box,
  Flex,
  Heading,
  SimpleGrid,
  Text,
  useMediaQuery,
} from "@chakra-ui/react";
import { content } from "@/data/content";
import useLanguage from "@/store/language";
import Reveal from "@/components/Reveal";

const Contact = () => {
  const { language } = useLanguage();
  const [isSmallestThan768] = useMediaQuery("(max-width: 1200px)");
  return (
    <SimpleGrid
      columns={{ base: 1, lg: 2 }}
      minH='40vh'
      alignItems='center'
      marginBlockEnd={{ base: "3rem", lg: "0" }}
      id='contact'>
      {!isSmallestThan768 && (
        <Box
          as='iframe'
          src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.261053961416!2d106.80777327582248!3d-6.2292739937588095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f19c6e35b28f%3A0x748573069d39f637!2s18%20Parc%20Place%20SCBD!5e0!3m2!1sid!2sid!4v1694232864754!5m2!1sid!2sid'
          width='100%'
          maxW='100%'
          marginInlineStart='auto'
          height='100%'
          allowFullScreen=''
          order='2'
          loading='lazy'
          referrerPolicy='no-referrer-when-downgrade'
        />
      )}

      <Box
        order='1'
        maxW={{ base: "550px", "2xl": "650px" }}
        marginInline='auto'>
        <Flex flexDir='column' justifyContent='center'>
          <Heading
            as='h2'
            marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
            fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
            {content[language].officeAddress.title.length > 0 && (
              <Flex
                flexDir='row'
                justifyContent={{ base: "center", lg: "flex-start" }}>
                <Text color='asasRed' as='span'>
                  {content[language].officeAddress.title.slice(0, 1)}
                </Text>
                <Text color='asasBlack' as='span'>
                  {content[language].officeAddress.title.slice(1)}
                </Text>
              </Flex>
            )}
          </Heading>
          {isSmallestThan768 && (
            <Box
              as='iframe'
              src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.261053961416!2d106.80777327582248!3d-6.2292739937588095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f19c6e35b28f%3A0x748573069d39f637!2s18%20Parc%20Place%20SCBD!5e0!3m2!1sid!2sid!4v1694232864754!5m2!1sid!2sid'
              width='100%'
              maxW='100%'
              marginInlineStart='auto'
              height='100%'
              allowfullscreen=''
              loading='lazy'
              referrerpolicy='no-referrer-when-downgrade'
            />
          )}
          <Reveal>
            <Box
              textAlign='justify'
              marginBlockStart='0.7rem'
              paddingInline={{ base: "1.5rem", lg: "0" }}>
              <Text>{content[language].officeAddress.address}</Text>
              <Text marginBlockStart='0.6rem'>
                {content[language].officeAddress.email}
              </Text>
            </Box>
          </Reveal>
        </Flex>
      </Box>
    </SimpleGrid>
  );
};

export default Contact;
