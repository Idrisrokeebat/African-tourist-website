import axios from 'axios'

const http = axios.create({
  baseURL: 'https://restcountries.com/v3.1'
})

export async function fetchAfricanCountries() {
  const response = await http.get('/region/africa')
  return response.data
}

export async function fetchWeather(lat, lon) {
  return {
    location: 'Local weather service coming soon',
    temperature: '––°C'
  }
}
