import { HStack, Text, Icon, Container, Box, Input, Button ,Flex } from '@chakra-ui/react'
import { GrLocation } from "react-icons/gr";



const Header = ({ DaysData, UserInput, setUserInput, Getdata, Searched, ChangeInput }) => {
  return (
    <Container maxW="container.xl" p={0}>
      <Box w={"100%"}>

        <HStack w={"100%"} h={"fit-content"} color={"black"} flexDir={{
          base: "column",
          md: "row"
        }} align={"center"} display={"flex"} alignItems={"center"} padding={{ base: "10px", md: "20px" }} gap={{ base: 4, md: 0 }}>

          <Flex 
            w={{ base: "100%", md: "40%" }} 
            flexDir={{ base: "column", md: "row" }} 
            align={{ base: "flex-start", md: "center" }} 
            justifyContent={"space-between"} 
            color={'silver'}
            gap={{ base: 2, md: 0 }}
          >
            <Box 
              w={{ base: "100%", md: "fit-content" }} 
              backgroundColor={"#ff6a5b"} 
              textAlign={"center"} 
              p={2}
            >
              <Text as="span" fontWeight={"800"} fontSize={"25px"} color={"black"}>SYNOPTIC</Text>
            </Box>

            {Searched &&
              <Box 
                display={"flex"} 
                justifyContent={{ base: "center", md: "space-between" }} 
                alignItems="center" 
                w={"full"} 
                px={{ base: 0, md: 4 }}
                py={{ base: 2, md: 0 }}
              >
                <HStack>
                  <Icon as={GrLocation} fontSize={"20px"} color="black" />
                  <Text as={"span"} display={'flex'} color="black" fontSize={{ base: "14px", md: "16px" }}>
                    Weather in <Text as={"span"} fontWeight={700} ml={1}>{DaysData.Name}</Text>
                  </Text>
                </HStack>
              </Box>
            }
          </Flex>

          <HStack w={{ base: "100%", md: "60%" }} display={"flex"} justifyContent={"space-between"} alignItems={"center"} >
            <Box w={"full"} gap={4} display={"flex"} justifyContent={{ base: "center", md: "flex-start" }}>

              {Searched &&
                <Input type="text"
                  placeholder='Enter City'
                  w={{ base: "60%", md: "50%" }}
                  marginLeft={{ base: 0, md: 20 }}
                  border={"1px solid white"}
                  value={UserInput}
                  onChange={(e) => {
                    setUserInput(e.target.value)
                  }}
                />
              }
              {Searched &&
                <Button bgColor={'#ff6a5b'} color={"black"} fontWeight={800} onClick={() => {
                  Getdata()
                }}>Search</Button>
              }
            </Box>
            <Text as={"span"} color={"black"} fontWeight={700} cursor={'pointer'} display={{ base: "none", md: "block" }}>M≡NU</Text>
          </HStack>
        </HStack>
      </Box>
    </Container>
  )
}

export default Header