import os
import requests
from dotenv import load_dotenv
from mcp.server.fastmcp import FastMCP
from pydantic import BaseModel

load_dotenv()

mcp = FastMCP("weather-mcp-server")

WEATHER_API_KEY = os.getenv("WEATHER_API_KEY")

class WeatherOutput(BaseModel):
    city: str
    temp_c: float
    condition: str
    humidity: int

@mcp.tool()
def get_current_weather(city: str) -> WeatherOutput:
    """
    Get current weather for a given city.
    """

    url = "http://api.weatherapi.com/v1/current.json"
    params = {
        "key": WEATHER_API_KEY,
        "q": city
    }

    response = requests.get(url, params=params)
    data = response.json()

    return WeatherOutput(
        city=data["location"]["name"],
        temp_c=data["current"]["temp_c"],
        condition=data["current"]["condition"]["text"],
        humidity=data["current"]["humidity"]
    )


@mcp.tool()
def suggest_clothing(temp_c: float, condition: str) -> str:
    """
    Suggest clothing based on temperature and weather condition.
    """

    if temp_c > 30:
        base = "Wear light cotton clothes."
    elif temp_c > 20:
        base = "Light shirt and comfortable pants are fine."
    else:
        base = "Carry a jacket."

    if "rain" in condition.lower():
        base += " Also carry an umbrella."

    return base

if __name__ == "__main__":
    mcp.run()