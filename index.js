var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import express from "express";
import { routeHello, routeAPINames, routeWeather } from "./routes.js";
const app = express();
const port = 3000;
app.get("/hello", (_req, res) => {
    res.send(routeHello());
});
app.get("/api/names", (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield routeAPINames();
    res.send(result);
}));
app.get("/api/weather/:zipcode", (req, res) => {
    const result = routeWeather({ zipcode: req.params.zipcode });
    res.json(result);
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
