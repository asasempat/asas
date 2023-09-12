import { content } from "@/data/content";
import { products } from "@/data/product";
import useLanguage from "@/store/language";
import {
  Box,
  Center,
  Container,
  Flex,
  Heading,
  ListItem,
  Text,
  UnorderedList,
} from "@chakra-ui/react";
import Reveal from "@/components/Reveal";

const Products = () => {
  const { language } = useLanguage();
  return (
    <Center
      bgColor='black'
      bgImage='/back_product.jpg'
      bgSize='cover'
      bgPos='center'
      bgRepeat='no-repeat'
      minH='100vh'
      id='products'>
      <Container maxW='1400px' paddingBlock={{ base: "3rem", lg: "6rem" }}>
        <Heading
          as='h2'
          marginBlock={{ base: "1.2rem", lg: "0.5rem" }}
          fontSize={{ base: "1.8rem", lg: "2.8rem" }}>
          {content[language].product.title.length > 0 && (
            <Flex
              flexDir='row'
              marginBlockEnd={{ base: "2rem", lg: "4rem" }}
              justifyContent='center'>
              <Text color='asasRed' as='span'>
                {content[language].product.title.slice(0, 1)}
              </Text>
              <Text color='white' as='span'>
                {content[language].product.title.slice(1)}
              </Text>
            </Flex>
          )}
        </Heading>
        <Reveal>
          <Center
            columns={4}
            gap='2.5rem'
            justifyContent='center'
            flexWrap='wrap'>
            {products.map((product, index, arr) => (
              <Box
                key={index}
                flex={{ lg: "0 0 calc(24% - 20px)" }}
                width='450px'
                maxW='100%'
                bgColor='#414141'
                paddingInline='2rem'
                height='510px'
                maxH='100%'
                paddingBlock='3rem'
                borderRadius='10px'
                color='white'>
                <Heading textAlign='center' fontSize='1.2rem' as='h3'>
                  {product.typeProduct}
                </Heading>
                <Heading
                  textAlign='center'
                  marginBlock='0.5rem'
                  fontSize='1.2rem'
                  as='h4'>
                  {product.seriesProduct}
                </Heading>
                <UnorderedList display='inline-block'>
                  {product.detailProduct.map((itemProduct, index) => (
                    <ListItem
                      key={index}
                      marginBlock={{ base: "0.8rem", lg: "0.9rem" }}
                      fontSize='1rem'>
                      {itemProduct}
                    </ListItem>
                  ))}
                </UnorderedList>
              </Box>
            ))}
          </Center>
        </Reveal>
      </Container>
    </Center>
  );
};

export default Products;
