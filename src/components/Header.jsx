import { HStack ,Text,Icon, Container, Box, Input, Button} from '@chakra-ui/react'
import { GrLocation } from "react-icons/gr";



const Header = ({DaysData , UserInput , setUserInput , Getdata , Searched , ChangeInput}) => {
  return (
    <Container >
    <Box w={"100%"}>

    <HStack  w={"100%"} h={"fit-content"} color={"black"} flexDir={ {
        base:"column",
        md:"row"
    }} align={"center"} display={"flex"} alignItems={"center"} padding={"20px"} >

      <HStack w={"40%"} display={"flex" } align={"center"} justifyContent={"space-between"}  color={'silver'}>
       <HStack  w={"fit-content"} display={"flex"} flexDirection={"column"} backgroundColor={"#ff6a5b"}  align={"center"} p={2} >
          <Text as="span" fontWeight={"800"} fontSize={"25px"} color={"black"}>SYNOPTIC</Text>
        </HStack>

        {Searched &&
        <Box display={"flex"} justifyContent={"space-between"}  w={"50%"}>

        <HStack>
          <Icon as={GrLocation} fontSize={"20px"}/>
          <Text as={"span"} display={'flex'}>Weather in <Text as={"span"} color={"black"} fontWeight={700}>       {DaysData.Name} </Text> </Text>
        </HStack>
        <HStack>
          <Text as={"span"}>℃</Text>| 
          <Text>℉</Text>
        </HStack>
        </Box>}
      </HStack>
      
      <HStack w={"60%"} display={"flex"} justifyContent={"space-between"} alignItems={"center"} >
        <Box w={"80%"} gap={4} display={"flex"}>

      {Searched && 
        <Input type="text" 
        placeholder='Enter City'
        w={"50%"}
        marginLeft={20}
        border={"1px solid white"}
        value={UserInput}
        onChange={(e)=>{
            setUserInput(e.target.value)
        }}
        />
    }
    {Searched && 
         <Button bgColor={'#ff6a5b'} color={"black"} fontWeight={800} onClick={()=>{
            Getdata()
         } }>Search</Button>
        }
        </Box>
        <Text as={"span"} color={"black"} fontWeight={700} cursor={'pointer'}>M≡NU</Text>
      </HStack>
    </HStack>
    </Box>
  </Container>
  )
}

export default Header