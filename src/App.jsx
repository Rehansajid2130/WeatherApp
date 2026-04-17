import React, { useEffect, useState } from 'react'
import "./App.css"
import Header from './components/Header';
import { Box, Button, Center, Image, Input ,Text,Skeleton,HStack,Stack } from '@chakra-ui/react';
import BottonSection from './components/BottonSection';

import sunsetImage from "./assets/images/sunset1.png"

import fetchWeatherData from "../src/components/ApiCall"
import clearDay from "./assets/images/clear.png";
import clearNight from "./assets/images/moon.png"
import partlyCloudyDay from "./assets/images/partly-cloudy.png";
import cloudy from "./assets/images/cloud.png";
import rain from "./assets/images/rain.png";
import { Toaster, toaster } from "@/components/ui/toaster"

const App = () => {
  const [UserInput, setUserInput] = useState("")
  const [Searched, setSearched] = useState(false)
  const [Error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [Conditions, setConditions] = useState({
    Condition: "",
    dateTime: "",
    humidity: "",
    feelslike: "",
    icon: "",
    pressure: "",
    sunrise: "",
    sunset: "",
    temp: "",
    precipprob: "",
    windspeed: "",
  })
  const [DaysData, setDaysData] = useState({
    address: "",
    cloud: "",
    cloudIcon: "",
    ApiDate: "",
    ApiDay: [],
    Text: "",
    condition: ""
  })

  const [DayDates, setDayDates] = useState({
    Day:"",
    Month: "",
    Date:""
  })
  const getWeatherIcon = (icon) => {
    const icons = {
      "clear-day": clearDay,
      "clear-night": clearNight,
      "partly-cloudy-day": partlyCloudyDay,
      "cloudy": cloudy,
      "rain": rain
    };
    return icons[icon] || cloudy;
  };
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const Getdata = async () => {
    setIsLoading(true)
    await sleep(1000)
    if (!UserInput.trim()) 
      {
        setError("Enter City Name")
        return;
      }
    try {
      const ApiData = await fetchWeatherData(UserInput);
      if(!ApiData || !ApiData.resolvedAddress)
      {
        setError("City not found")
        return
      }
      setdata(ApiData)
    }
     catch (error) 
    {
      console.log(Error);
    }
    finally{
      console.log(Error);

      setIsLoading(false)
    }
  }
  const setdata = async (ApiData) => {
    
    console.log(ApiData)
    setDaysData(prev => ({
      ...prev,
      Name: ApiData.address,
      ApiDate: ApiData.days[0].datetime,
      Text: ApiData.days[0].description,
      cloudIcon: ApiData.days[0].icon,
      tempmin: ApiData.days[0].tempmin,
      tempmax: ApiData.days[0].tempmax,
      ApiDay: ApiData.days,
      condition: ApiData.days[0].conditions

    })
    )

    setConditions(prev => ({
      ...prev,
      Condition: ApiData.currentConditions.conditions,
      dateTime: ApiData.currentConditions.datetime,
      humidity: ApiData.currentConditions.humidity,
      feelslike: ApiData.currentConditions.feelslike,
      icon: ApiData.currentConditions.icon,
      pressure: ApiData.currentConditions.pressure,
      sunrise: ApiData.currentConditions.sunrise,
      sunset: ApiData.currentConditions.sunset,
      temp: ApiData.currentConditions.temp,
      precipprob: ApiData.currentConditions.precipprob,
      windspeed: ApiData.currentConditions.windspeed,
    }))
    getdates(ApiData.days[0].datetime)
  }
  const getdates = (Apidate) => {
    const date = Apidate;

    const dayNumber = new Date(date).getDate();
    const dayName = new Date(date).toLocaleDateString("en-US", { weekday: "long" })
    const month = new Date(date).toLocaleDateString("en-US", { month: "long" });
    setDayDates( prev=>({...prev , 
      Day:dayName,
      Month: month,
      Date:dayNumber
    }))
    setUserInput("")

  }
  const ChangeInput = () =>{
    setSearched(prev => !prev)

  }

  return (


    <Box padding={{ base: "15px", md: "20px" }} display={"flex"} minHeight={"100vh"} margin={"0px"}
    bgAttachment="scroll" bgImage={`url(${sunsetImage})`} bgSize="cover" flexDir={"column"} 
    justifyContent={"space-between"}>


      <Header DaysData={DaysData} UserInput={UserInput} setUserInput={setUserInput} Getdata={Getdata} Searched={Searched} ChangeInput = {ChangeInput} />

        {isLoading && 
        <Stack minH={"100vh"} w={"100%"} display={'flex'}  bgColor={""}>
          <Stack flex="1" >
          <Skeleton width={{ base: "100%", md: "50%" }} 
          marginTop={"80px"} marginRight={"20px"} marginLeft={{ base: "0", md: "80px" }}
           height="230px" variant="pulse"
        />
        <Stack display={"flex"} flexDir={{ base: "column", md: "row" }} w={"100%"} align={{ base: "center", md: "flex-start" }}>
        {Array.from({ length: 7 }).map((_, i) =>(
            <Box key={i} w={{ base: "90%", md: "100%" }} >
          <Skeleton height="220px" width="100%"
          marginTop={"20px"} variant="pulse" />
          </Box>
        ))}
        </Stack>
        </Stack>
           </Stack>
        }
      <Box w={"100%"} minH={!Searched ? "50vh" : "auto"} >
    {!Searched && !isLoading && 
         <Box w={"100%"} h={"50%"} alignItems={"center"} display={"flex"} justifyContent={"center"}
        fontSize={{ base: "40px", md: "80px" }} color={"black"} fontWeight={800} textAlign={"center"} py={10}
        >
        <Text as={"span"} color={"#133964"}>Weather Forecast</Text>

        </Box>
    }

        {!Searched &&

        <Box w={"100%"} display={"flex"} flexDir={{ base: "column", md: "row" }}
        justifyContent={"center"} alignItems={"center"} color={"black"} gap={4}>

        <Input type='text'
        placeholder='Enter City Name'
        w={{ base: "100%", md: "50%" }}
        border={"1px solid #ff6a5b"}
        color={"#ff6a5b"}
        borderRadius={"10px"}
        h={"50px"}
        onChange={(e)=>{
          setUserInput(e.target.value)
        }}
        />
        <Button border={"1px solid #ff6a5b"}
        color={"black"}
        borderRadius={"10px"}
        backgroundColor={"#ff6a5b"}
        fontWeight={600}
        h={"50px"}
        w={{ base: "100%", md: "fit-content" }}
        onClick={()=>{
          Getdata()
          ChangeInput()
        }}
        >Search</Button>
        </Box>
      }
      </Box>

    {Searched && !isLoading && 
      <BottonSection DayDates={DayDates} DaysData={DaysData} Conditions={Conditions} getWeatherIcon={getWeatherIcon}/>
      
    }
      </Box>
  )
}

export default App