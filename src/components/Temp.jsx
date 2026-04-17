import { Box, HStack, Icon, Image, Text, VStack ,Flex } from '@chakra-ui/react'
import { useEffect, useState} from 'react'

const Temp = ({DaysData ,getWeatherIcon}) => {

    const [DayDates, setDayDates] = useState({})

    useEffect(()=>{
        const getdates = () => {
            const date = DaysData.datetime;
            const dayNumber = new Date(date).getDate();
            const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "long" })
        const month = new Date(date).toLocaleDateString("en-US", { month: "long" });
        setDayDates( prev=>({...prev ,
          Day:dayName,
          Month: month,
          Date:dayNumber
        }))
        console.log(DayDates);
        console.log(DayDates.condition);
        console.log(DayDates.Day);
    }
    getdates()
},[])

  return (
    <Box w={{ base: "100%", md: "120px" }} h={"fit-content"} bg={{ base: "rgba(0,0,0,0.1)", md: "transparent" }} borderRadius="md" p={{ base: 2, md: 0 }}>
        <Flex 
            flexDir={{ base: "row", md: "column" }} 
            justifyContent={{ base: "space-between", md: "flex-start" }} 
            alignItems={{ base: "center", md: "flex-start" }}
            gap={{ base: 2, md: 0 }}
            w="full"
        >
            <VStack align={{ base: "flex-start", md: "center" }} spacing={0} w={{ base: "30%", md: "full" }}>
                <Text fontWeight={600} fontSize={{ base: "14px", md: "16px" }}>
                    {DayDates.Day}
                </Text>
                <Text as={"span"} color={"silver"} fontSize={11}>
                   {DayDates?.dayName} {DayDates?.month}
                </Text>
            </VStack>

            <HStack w={{ base: "40%", md: "full" }} justifyContent={{ base: "center", md: "flex-start" }} spacing={{ base: 4, md: 1 }}>
                <VStack spacing={0}>
                    <Text as={"span"} color={"silver"} fontSize={13}>Min. {DaysData.tempmin} </Text>
                    <Text as={"span"} color={"silver"} fontSize={13}>Max. {DaysData.tempmax} </Text>
                </VStack>
                <Image src={getWeatherIcon(DaysData.icon)} alt='weather icon' h={{ base: "35px", md: "50px" }} />
            </HStack>

            <VStack w={{ base: "30%", md: "full" }} align={{ base: "flex-end", md: "flex-start" }}>
                <Text as={"span"} color={"silver"} fontSize={12} textAlign={{ base: "right", md: "left" }}>
                    {DaysData.conditions}
                </Text>
            </VStack>
        </Flex>
    </Box>
  )
}

export default Temp