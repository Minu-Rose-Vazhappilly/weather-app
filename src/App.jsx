import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useFetch from './useFetch'
import cloudImg from './assets/cloud.png';
import pressureImg from './assets/pressure.png'

function App() {
  const [city, setCity] = useState(""); // 
  const [weatherdata, setWeather] = useFetch(null)
  console.log(weatherdata);


  return (
    <>
      <h1 className='text-center mt-3' style={{ color: "purple" }}>Weather App</h1>

      <div className='d-flex justify-content-center align-items-center' style={{ height: "50px", position: "relative", display: "inline-block" }}>
        <input type="text" className='form-control w-75  border rounded-pill pe-5 mt-3' placeholder='Input City Name' value={city} onChange={(event) => setCity(event.target.value)} style={{ height: "50px" }} />
        <button onClick={() => setWeather(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8ac5c4d57ba6a4b3dfcf622700447b1e&units=metric`)} className='mt-2 btn btn-primary' style={{ height: "40px", width: "40px", borderRadius: "50%", position: "absolute", right: "calc(13% + 5px)", top: "50%", transform: "translateY(-50%)" }}> <i className="fa-solid fa-magnifying-glass"></i></button>
      </div>
      <div className='d-flex justify-content-center align-items-center flex-column'>
        {weatherdata && <h1 className='text-center mt-2' style={{ fontSize: "90px",color:"purple" }}>{weatherdata.main.temp}°C</h1>}
        <img src={cloudImg} alt="Cloud" className='' style={{ width: "300px", height: "200px", marginTop: "-43px" }} />
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 col-md-4">
            <div className="card mb-3" style={{ backgroundColor: "rgba(240, 229, 248, 1)" }}>
              <div className="card-body">
                <h5 class="card-title"><i class="fa-solid fa-droplet" style={{ color: "purple" }}></i></h5>
                <h5 className="card-title"  style={{ color: "purple" }}>Humidity</h5>
                {weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.main.humidity}%</p>}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card mb-3" style={{ backgroundColor: "rgba(240, 229, 248, 1)" }}>
              <div className="card-body">
                <h5 class="card-title"><i className="fa-solid fa-wind" style={{ color: "purple" }}></i></h5>
                <h5 className="card-title"  style={{ color: "purple" }}>Wind</h5>
                {weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.wind.speed} km/h</p>}
              </div>
            </div>
          </div>

          <div className="col-12 col-md-4">
            <div className="card mb-3" style={{ backgroundColor: "rgba(240, 229, 248, 1)" }}>
              <div className="card-body">
                <h5 class="card-title"><img src={pressureImg} alt=""style={{width:"20px",height:"20px"}}/></h5>
                <h5 className="card-title" style={{ color: "purple" }}>Pressure</h5>
                {weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.main.pressure} hPa</p>}
              </div>
            </div>
          </div>
        </div>
      </div>

    <div className='p-5'>
      <div className="container-fluid">
        <div className="row rounded p-3" style={{backgroundColor: "rgba(240, 229, 248, 1)"}}>
          <div className="col-md-3">Visibility{weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.visibility}km</p>}</div>
          <div className="col-md-3">Description{weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.weather[0].description}</p>}</div>
          <div className="col-md-3">Weather{weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.weather[0].main}</p>}</div>
          <div className="col-md-3">Feels like{weatherdata && <p className="card-text"  style={{ color: "purple" }}>{weatherdata.main.feels_like}°C</p>}</div>
        </div>
      </div>
    </div>

    </>
  )
}

export default App
