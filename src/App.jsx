import React, { useState } from 'react'
import { Atom } from 'react-loading-indicators'
import './App.css'

function App() {
  let [city, setCity] = useState("")

  let [weather, setWeather] = useState(null)

  let [loading, setLoading] = useState(false)
  let [error, setError] = useState("")

  function searchWeather() {

    if (city.trim() === "") {
         setError("Please Enter Your City Name")
         return

    }else{

    setLoading(true)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9925e016a9be85598f5f932410e08d2b&units=metric`

    fetch(url)
      .then((response) => {
        return response.json()


      }).then((data) => {
        console.log(data);

        if (data.cod == "404") {
          setWeather(null)
          setLoading(false)
          setError(data.message)
        } else {
          setWeather(data)
          setLoading(false)
          setError("")
        }

        //  setTimeout(() => {
        //     setLoading(false);
        // }, 2000);
        console.log(weather);
        // console.log(loading);

      }).catch((err) => {
        setLoading(false)
        setWeather(null)
        setError("Please Check Your Internet Connection")
      })
    }
  }



  return (
    <>
    <div className="container">
      <div className="card">
      <h1>Weather App</h1>
      <input value={city}
        onKeyDown={(e) => {
          if (e.key == "Enter") {
            searchWeather()
          }
        }}
        onChange={(e) => { setCity(e.target.value) }}
        type="text"
        placeholder='Enter Your City' />
      <button onClick={() => { searchWeather() }}>Search</button>
       
     
      {loading ? (<Atom color="#002cff" size="large" text="" textColor="#1412ff" />) : (

        <>
          {error && <h2>{error}</h2>}

          {weather && (
            <>
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="Weather Icon" />
              <h2>City: {weather?.name}</h2>
              <h3>Temperature🌡️ : {weather?.main.temp}°C </h3>
              <h3>Weather💭: {weather?.weather[0]?.main}</h3>
              <h3>Humidity: {weather?.main.humidity}%</h3>
              <h3>Pressure: {weather?.main.pressure}hPa</h3>
              <h3>Wind Speed: {weather?.wind.speed}km/h</h3>
            </>
          )}
        </>
      )

      }
      </div>
        </div>
    </>
  )
}

export default App