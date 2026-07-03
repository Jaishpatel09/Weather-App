import React, { useState } from 'react'
import { Atom } from 'react-loading-indicators'

function App() {
  let [city,setCity] =useState("")

  let [weather,setWeather] = useState(null)

  let[loading,setLoading] = useState(false)
  let [error,setError]  = useState("")

  function searchWeather(){
    setState(true)
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9925e016a9be85598f5f932410e08d2b&units=metric`

      fetch(url)
        .then((response)=>{
          return response.json()
         
          
        }).then((data)=>{
          setWeather(data)
          console.log(data);
          
     setTimeout(() => {
        setState(false);
    }, 2000);
          console.log(weather);
          console.log(loading);
          
        })
  }
  

  
  return (
    <>
    <h1>Weather App</h1>
    <input value={city}
    onChange={(e)=>{setCity(e.target.value)}}
    type="text" 
    placeholder='Enter Your City' />
    <button onClick={()=>{searchWeather()}}>Search</button>
     {/* { state ?( <h1>Loading....</h1>): */}
     { state ?( <Atom color="#002cff" size="large" text="" textColor="#1412ff" />):
     <>
     <h2>City: {weather?.name}</h2>
     <h3>Temperature🌡️ : {weather?.main.temp}°C </h3>
     <h3>Weather💭: {weather?.weather[0]?.main}</h3>
     <h3>Humidity: {weather?.main.humidity}%</h3>
     <h3>Pressure: {weather?.main.pressure}hPa</h3>
     <h3>Wind Speed: {weather?.wind.speed}km/h</h3>
     </>
}
    </>
  )
}

export default App