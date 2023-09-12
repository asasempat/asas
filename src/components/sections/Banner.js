import { Button, Center, Fade, Flex, Text } from "@chakra-ui/react";

const Banner = () => {
  const handleScrollDown = () => {
    window.scrollTo({
      top: 800,
      behavior: "smooth",
    });
  };

  return (
    <Center
      bgImage='/Banner.jpg'
      bgRepeat='no-repeat'
      bgPos='center'
      bgSize='cover'
      width='100%'
      minH='100vh'
      position='relative'
      zIndex='1'
      _before={{
        content: `''`,
        position: "absolute",
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,.6)",
        zIndex: "2",
      }}>
      <Center flexDir='column' position='relative' zIndex='3'>
        <Text
          as='h1'
          color='white'
          display='flex'
          width='100%'
          flexDir='column'
          textAlign='center'
          textTransform='uppercase'
          fontSize={{ base: "1.8rem", md: "2.5rem", lg: "5rem" }}
          fontWeight='800'>
          <Text as='span'>
            <Text as='span' color='asasRed'>
              A
            </Text>
            <Text as='span'>sas</Text>
          </Text>
          <Text
            as='span'
            textAlign='center'
            marginBlockStart={{ base: "-0.5rem", md: "-1rem", lg: "-2rem" }}
            display='flex'
            justifyContent='center'
            alignItems='center'
            gap='0.5rem'>
            <Text>
              <Text as='span' color='asasRed'>
                E
              </Text>
              <Text as='span'>mpat</Text>
            </Text>
            <Text>
              <Text as='span' color='asasRed'>
                S
              </Text>
              <Text as='span'>audara</Text>
            </Text>
          </Text>
        </Text>
        <Button
          marginBlockStart='0.5rem'
          variant='unstyled'
          bgColor='asasRed'
          color='white'
          cursor='pointer'
          fontSize={{ base: "md", md: "lg", lg: "xl" }}
          borderRadius='5px'
          paddingInline={{ base: "1.5rem", lg: "2rem" }}
          transition='transform .2s ease-in-out'
          _hover={{ transform: "translateY(10px)" }}
          onClick={handleScrollDown}>
          Explore
        </Button>
      </Center>
    </Center>
  );
};

export default Banner;
