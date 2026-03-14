import React from 'react'
import { HStack ,Text,Icon, Container,VStack, Box, Flex, Image} from '@chakra-ui/react'
import Temp from './Temp'

const BottonSection = ({DaysData , Conditions , DayDates ,getWeatherIcon}) => {
    
   
  return (
    <Box w={"100%"}  h={"fit-content"}> 
      <HStack  h={"200px"} display={'flex'} justifyContent={"center"} marginBottom={"50px"}>
      <Box w={"90%"} display={'flex'}  gap={20}> 
        <VStack w={"fit-content"} display={"flex"}  justifyContent={"flex-start"}>
            <Box>
                <Image src={getWeatherIcon(Conditions.cloudIcon)} alt='sada' width={"110px"}/>
            </Box>
            <Box display={"flex"} flexDir={"column"}>
                <Text as={"span"} fontSize={12}>Sunrise  {Conditions.sunrise}</Text>
                <Text as={"span"} fontSize={12}>Sunset {Conditions.sunset}</Text>
            </Box>
        </VStack>
        <VStack display={'flex'} justifyContent={"start"} alignItems={"self-start"}>
            <Text fontWeight={600}>
            {DayDates.Day} {DayDates.Date}   {DayDates.Month} {Conditions?.dateTime}
            
            </Text>
            <Text as={"span"} fontSize={"70px"} fontWeight={600} color={"#ff6a5b"}>
                +{Conditions.temp}*C
            </Text>
            <Text fontWeight={500}>Feels like {Conditions.feelslike}*</Text>
            <Text as={"span"} fontSize={13}>{Conditions.Condition}</Text>
        </VStack>
        <VStack display={'flex'} justifyContent={"start"} alignItems={"self-start"}>
            <Text as={"h1"} fontWeight={600} fontSize={20}>
                More Details
            </Text>
            <Text color={"silver"}>
                Wind Speed: <Text as={"span"} color={"white"}>
                    {Conditions.windspeed}
                     m/s
                    </Text>
            </Text>
            <Text color={"silver"}>
                Air humidity: <Text as={"span"} color={"white"}> 
                    {Conditions.humidity}%
                    </Text>
            </Text>
            <Text color={"silver"}>
                Pressure: <Text as={"span"} color={"white"}>

                {Conditions.pressure}mm
                </Text>
            </Text>
            <Text color={"silver"}>
                Precipitation probility: <Text as={"span"} color={"white"}>
                     {Conditions.precipprob}%
                    </Text>
            </Text>
        </VStack>
      </Box>
      </HStack>
        <Box display={"flex"} w={"100%"} justifyContent={"center"}>

      <Box w={"90%"} h={"1px"} bgColor={"white"} marginBottom={"20px"}> </Box>
        </Box>

      <HStack   maxH={"200px"} display={'flex'} alignItems={"center"} justifyContent={"space-evenly"}  >
      <Box display={'flex'} justifyContent={"center"} w={"100%"} gap={20} >

        {Array.isArray(DaysData.ApiDay) && DaysData.ApiDay.slice(0,7).map((DaysData , index)=>(
            <div key={index}>
                <Temp  DaysData = {DaysData} getWeatherIcon={getWeatherIcon}  />
            </div>
        ))}

   
      </Box>
      </HStack>
    </Box>

  )
}

export default BottonSection