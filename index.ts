import express, { Request, Response } from "express"
import { routeHello, routeAPINames, routeWeather } from "./routes.js"

const app = express()
const port = 3000

app.get("/hello", (_req: Request, res: Response) => {
  res.send(routeHello())
})

app.get("/api/names", async (_req: Request, res: Response) => {
  const result = await routeAPINames()
  res.send(result)
})

app.get(
  "/api/weather/:zipcode",
  (req: Request<{ zipcode: string }>, res: Response) => {
    const result = routeWeather({ zipcode: req.params.zipcode })
    res.json(result)
  }
)

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
