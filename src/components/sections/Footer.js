import { Center, Text } from "@chakra-ui/react";
import React from "react";

const Footer = () => {
  return (
    <Center height='60px' bgColor='asasGray'>
      <Text
        textAlign='center'
        color='black'
        fontWeight='600'
        fontSize={{ base: "1rem", lg: "1.15rem" }}>
        Copyright 2023 PT. Asas Empat Saudara
      </Text>
    </Center>
  );
};

export default Footer;
