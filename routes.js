var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import fetch from "node-fetch";
function routeHello() {
    return "Hello World!";
}
function routeAPINames() {
    return __awaiter(this, void 0, void 0, function* () {
        const response = yield fetch("https://api.sampleapis.com/futurama/characters");
        const data = (yield response.json());
        const names = data.map((item) => item.name);
        return JSON.stringify(names);
    });
}
function queryWeatherData(zipcode) {
    return {
        zipcode: zipcode,
        weather: "Sunny",
        temp: 72
    };
}
function routeWeather(query) {
    return queryWeatherData(query.zipcode);
}
export { routeHello, routeAPINames, routeWeather };
