import React, { useState } from 'react'

function App() {
  let [city,setCity] =useState("")
  // console.log(city);
  let [weather,setWeather] = useState(null)

  let[state,setState] = useState(false)

  function searchWeather(){
    setState(true)
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9925e016a9be85598f5f932410e08d2b&units=metric`

      fetch(url)
        .then((response)=>{
          return response.json()
          // console.log(response);
          
        }).then((data)=>{
          setWeather(data)
          setState(false)
          
          console.log(weather);
          console.log(state);
          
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
     { state ?( <h1>Loading....</h1>):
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