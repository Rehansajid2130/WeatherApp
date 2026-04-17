import React from 'react'
import { HStack ,Text,Icon, Container,VStack, Box, Flex, Image} from '@chakra-ui/react'
import Temp from './Temp'

const BottonSection = ({DaysData , Conditions , DayDates ,getWeatherIcon}) => {
    
   
  return (
    <Box w={"100%"} h={"fit-content"} py={6}> 
      <HStack minH={{ base: "auto", md: "200px" }} display={'flex'} justifyContent={"center"} marginBottom={{ base: "20px", md: "50px" }}>
      <Box w={"90%"} display={'flex'} flexDir={{ base: "column", md: "row" }} gap={{ base: 6, md: 20 }} alignItems={{ base: "center", md: "flex-start" }}> 
        <VStack w={{ base: "full", md: "fit-content" }} display={"flex"} justifyContent={"flex-start"} alignItems={{ base: "center", md: "flex-start" }}>
            <Box>
                <Image src={getWeatherIcon(Conditions.cloudIcon)} alt='weather icon' width={{ base: "80px", md: "110px" }}/>
            </Box>
            <Box display={"flex"} flexDir={"column"} textAlign={{ base: "center", md: "left" }}>
                <Text as={"span"} fontSize={12}>Sunrise  {Conditions.sunrise}</Text>
                <Text as={"span"} fontSize={12}>Sunset {Conditions.sunset}</Text>
            </Box>
        </VStack>
        <VStack display={'flex'} justifyContent={"start"} alignItems={{ base: "center", md: "self-start" }} w={{ base: "full", md: "auto" }}>
            <Text fontWeight={600} textAlign={{ base: "center", md: "left" }}>
            {DayDates.Day} {DayDates.Date}   {DayDates.Month} {Conditions?.dateTime}
            
            </Text>
            <Text as={"span"} fontSize={{ base: "50px", md: "70px" }} fontWeight={600} color={"#ff6a5b"}>
                +{Conditions.temp}*C
            </Text>
            <Text fontWeight={500}>Feels like {Conditions.feelslike}*</Text>
            <Text as={"span"} fontSize={13}>{Conditions.Condition}</Text>
        </VStack>
        <VStack display={'flex'} justifyContent={"start"} alignItems={{ base: "center", md: "self-start" }} w={{ base: "full", md: "auto" }}>
            <Text as={"h1"} fontWeight={600} fontSize={20}>
                More Details
            </Text>
            <Box textAlign={{ base: "center", md: "left" }}>
                <Text color={"silver"}>
                    Wind Speed: <Text as={"span"} color={"white"}>
                        {Conditions.windspeed} m/s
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
            </Box>
        </VStack>
      </Box>
      </HStack>
        <Box display={"flex"} w={"100%"} justifyContent={"center"}>
            <Box w={"90%"} h={"1px"} bgColor={"white"} marginBottom={"20px"}> </Box>
        </Box>

      <Box display={'flex'} flexDir={{ base: "column", md: "row" }} alignItems={"center"} justifyContent={"center"} w={"100%"} gap={{ base: 4, md: 20 }} px={4}>

        {Array.isArray(DaysData.ApiDay) && DaysData.ApiDay.slice(0,7).map((DaysData , index)=>(
            <Box key={index} w={{ base: "100%", md: "auto" }} borderBottom={{ base: "1px solid rgba(255,255,255,0.1)", md: "none" }} pb={{ base: 2, md: 0 }}>
                <Temp DaysData = {DaysData} getWeatherIcon={getWeatherIcon} />
            </Box>
        ))}

      </Box>
    </Box>

  )
}

export default BottonSection