import { Box, HStack, Icon, Image, Text, VStack } from '@chakra-ui/react'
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
    <Box  w={"120px"}  h={"fit-content"} >
        <VStack  display={'flex'} flexDir={"column"} justifyContent={"flex-start"}  h={"220px"} alignItems={"flex-start"} >
            <HStack>
                <Text fontWeight={600}>
                {DayDates.Day}
                </Text>
            </HStack>
            <HStack>
                <Text as={"span"} color={"silver"} fontSize={13}>
                   {DayDates?.dayName} {DayDates?.month}
                </Text>
            </HStack >
                <VStack><Text as={"span"} color={"silver"} fontSize={15}>Min. {DaysData.tempmin} </Text></VStack>
                <VStack><Text as={"span"} color={"silver"} fontSize={15}>Max.{DaysData.tempmax} </Text></VStack>
                <VStack> <Image src={getWeatherIcon(DaysData.icon)} alt='sada' h={"50px"}  /></VStack>
                 <VStack><Text as={"span"} color={"silver"} fontSize={15}>
                    {DaysData.conditions}</Text></VStack>
        </VStack>
    </Box>
  )
}

export default Temp