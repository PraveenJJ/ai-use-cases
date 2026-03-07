# MCP Weather + Clothing Agent (VS Code Copilot)

## Overview

This project demonstrates a simple **multi-step AI agent** built using:

* Model Context Protocol (MCP)
* Python (FastMCP)
* GitHub Copilot Chat in VS Code
* WeatherAPI.com

The agent performs **tool chaining**:

1. Fetches live weather data for a city
2. Uses that data to generate clothing recommendations

This is a minimal proof-of-concept to understand:

* MCP server setup
* Tool registration
* Structured tool outputs (Pydantic models)
* Multi-tool orchestration
* Copilot ↔ MCP communication over stdio

---

# What This Agent Does

### Tool 1 — `get_current_weather`

Calls WeatherAPI.com and returns structured weather data:

```json
{
  "city": "Bangalore",
  "temp_c": 30.1,
  "condition": "Partly cloudy",
  "humidity": 43
}
```

---

### Tool 2 — `suggest_clothing`

Takes structured weather input:

```json
{
  "temp_c": 30.1,
  "condition": "Partly cloudy"
}
```

Returns a clothing recommendation:

```
Wear light cotton clothes.
```

---

# How It Works (Execution Flow)

When you ask in Copilot Chat:

> What should I wear in Bangalore today?

### Step 1 — LLM Decision

Copilot detects weather intent and calls:

```
get_current_weather(city="Bangalore")
```

### Step 2 — External API Call

Your Python MCP server:

* Calls WeatherAPI
* Parses response
* Returns structured output

### Step 3 — Tool Chaining

Copilot then calls:

```
suggest_clothing(temp_c=30.1, condition="Partly cloudy")
```

### Step 4 — Final Answer

Copilot formats and returns the final response.

All orchestration is done automatically by the LLM.

---

# Project Structure

```
mcp-weather-server/
│
├── server.py
├── .env
├── venv/
└── README.md
```

---

# Requirements

* Python 3.10+
* VS Code (latest version)
* GitHub Copilot Chat (with MCP support)
* WeatherAPI.com API key

---

# Setup Instructions

## 1. Clone or Create Project Folder

```
mkdir mcp-weather-server
cd mcp-weather-server
```

---

## 2. Create Virtual Environment

Windows:

```
python -m venv venv
venv\Scripts\activate
```

---

## 3. Install Dependencies

```
pip install mcp requests python-dotenv pydantic
```

---

## 4. Add Environment Variables

Create `.env`:

```
WEATHER_API_KEY=your_api_key_here
```

---

## 5. MCP Configuration

In your `mcp.json` (or VS Code MCP config):

```json
{
  "servers": {
    "weather-agent": {
      "type": "stdio",
      "command": "C:\\FULL\\PATH\\TO\\venv\\Scripts\\python.exe",
      "args": [
        "C:\\FULL\\PATH\\TO\\server.py"
      ]
    }
  }
}
```

Important:

* Use absolute paths
* Use venv python executable
* Do NOT use plain `"python"`

---

## 6. Restart VS Code

After configuration:

* Close VS Code fully
* Reopen
* Open Copilot Chat

---

# How To Test

Try:

```
What is the weather in Bangalore?
```

Then:

```
What should I wear in Bangalore today?
```

You should see:

* Multiple tool calls in Output panel
* Sequential `CallToolRequest` logs
* No manual API calls from your side

---

# Debugging

If you see:

```
ModuleNotFoundError
```

Ensure dependencies are installed inside the venv used in MCP config.

If MCP does not start:

* Check Output → GitHub Copilot Chat
* Confirm correct Python path
* Ensure Copilot Chat supports MCP

---

# What This Demonstrates

* MCP server lifecycle
* STDIO transport
* Tool registration via decorators
* Pydantic output validation
* Structured tool chaining
* LLM-based orchestration
* Safe tool execution model

---

# Key Learning

This project shows that:

> The LLM does not execute your code.
> It decides *which tool to call*.
> Your MCP server executes the logic.

This separation is the foundation of production AI agent systems.

---