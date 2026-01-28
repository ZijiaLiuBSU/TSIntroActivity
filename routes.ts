import fetch from "node-fetch"

function routeHello(): string {
  return "Hello World!"
}

async function routeAPINames(): Promise<string> {
  const response = await fetch("https://api.sampleapis.com/futurama/characters")
  const data: responseItemType[] = (await response.json()) as responseItemType[]

  const names = data.map((item) => item.name)
  return JSON.stringify(names)
}

function queryWeatherData(zipcode: string): WeatherDetailType {
  return {
    zipcode: zipcode,
    weather: "Sunny",
    temp: 72
  }
}

function routeWeather(query: WeatherQueryInterface): WeatherDetailType {
  return queryWeatherData(query.zipcode)
}

export { routeHello, routeAPINames, routeWeather }
