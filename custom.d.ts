type responseItemType = {
  id: number
  name: string
}

type WeatherDetailType = {
  zipcode: string
  weather: string
  temp: number
}

interface WeatherQueryInterface {
  zipcode: string
}
