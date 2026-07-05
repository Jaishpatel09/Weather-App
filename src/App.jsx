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

    } else {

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
          <h1 className='title'>Weather App</h1>
          <div className="search-box">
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
          </div>


          {loading ? (
            <div className="loader"><Atom color="#002cff" size="large" text="" textColor="#1412ff" /> </div>) : (
             
            <>
              {error && <div className="error"><h2>{error}</h2> </div>}

              {weather && (
                <>
                  <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="Weather Icon" />
                  <h2 className='city'>{weather?.name}</h2>
                  <h2 className='temp'>{weather?.main.temp}°C </h2>
                  <p className='condition'>{weather?.weather[0]?.main}</p>
                  <div className="details">
                    <div className="detail-box">
                      <h4>💧 Humidity</h4>
                      <p>{weather?.main?.humidity}%</p>
                    </div>
                    <div className='detail-box'>
                      <h4>🌡 Pressure</h4>
                      <p>{weather?.main?.pressure}hPa</p>
                    </div>
                    <div className="detail-box">
                      <h4>🌬 Wind</h4>
                      <p>{weather?.wind.speed}km/h</p>
                    </div>
                    <div className="detail-box">
                      <h4>☁️ Weather</h4>
                      <p>{weather?.weather[0]?.main}</p>
                    </div>
                  </div>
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