# MCP Weather & Clothing Agent

A simple **multi-step AI agent** built using the **Model Context Protocol (MCP)** that demonstrates how large language models can orchestrate external tools.

This project shows how an LLM can:

1. Retrieve live weather information for a city
2. Use that information to generate clothing recommendations

The goal of this project is to understand how **MCP servers expose tools that Copilot can discover and invoke automatically**.

---

# Architecture

The system consists of three main components:

* **GitHub Copilot Chat (LLM orchestration layer)**
* **MCP Server (Python FastMCP)**
* **External API (WeatherAPI)**

Execution flow:

```
User Prompt
     ↓
Copilot Chat
     ↓
Tool Selection
     ↓
MCP Server
     ↓
Weather API
     ↓
Structured Response
     ↓
Second Tool Execution
     ↓
Final Response
```

The LLM does not execute any external logic itself.
Instead, it **decides which tool to call**, while the MCP server performs the actual work.

---

# Tools Implemented

## 1. `get_current_weather`

Fetches current weather information from **WeatherAPI.com**.

Example output:

```json
{
  "city": "Bangalore",
  "temp_c": 30.1,
  "condition": "Partly cloudy",
  "humidity": 43
}
```

---

## 2. `suggest_clothing`

Consumes the structured weather data and returns a clothing recommendation.

Example input:

```json
{
  "temp_c": 30.1,
  "condition": "Partly cloudy"
}
```

Example output:

```
Wear light cotton clothes.
```

---

# Example Interaction

User prompt in Copilot Chat:

```
What should I wear in Bangalore today?
```

Execution steps:

1. Copilot determines weather data is required.
2. Calls the MCP tool:

```
get_current_weather(city="Bangalore")
```

3. MCP server fetches weather from WeatherAPI.
4. Copilot receives structured weather output.
5. Copilot calls the second tool:

```
suggest_clothing(temp_c=30.1, condition="Partly cloudy")
```

6. The final response is generated and returned to the user.

---

# Project Structure

```
mcp-weather-server/
│
├── server.py        # MCP server with tool definitions
├── .env             # Weather API key
├── venv/            # Python virtual environment
└── README.md
```

---

# Requirements

* Python **3.10+**
* **VS Code** (latest version)
* **GitHub Copilot Chat** with MCP support
* A **WeatherAPI.com API key**

---

# Setup Instructions

## 1. Create Virtual Environment

```bash
cd mcp-weather-server
python -m venv venv
```

---

## 2. Add Environment Variables

Create a `.env` file:

```
WEATHER_API_KEY=your_api_key_here
```

---

## 3. Configure MCP Server in VS Code

Create or update your MCP configuration file.

Example:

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

Important notes:

* Use **absolute paths**
* Point to the **Python executable inside the virtual environment**
* Do **not** use `"python"` as the command

---

## 4. Restart VS Code

After configuring MCP:

1. Close VS Code completely
2. Reopen the project
3. Open **Copilot Chat**

---

# Testing the Agent

Try asking Copilot:

```
What should I wear in Bangalore today?
```

You should see Copilot:

1. Call the weather tool
2. Call the clothing recommendation tool
3. Return a final answer

Example response:

```
In Bangalore today, the weather is 27.1°C and clear.

Given the warm conditions, a light shirt and comfortable pants would be a great choice.
```

---

# Alternate Setup (Antigravity MCP Manager)

If using the **Antigravity MCP server manager extension**:

1. Press:

```
Ctrl + Shift + P
```

2. Run:

```
Antigravity: Manage MCP Servers
```

3. Select **View Raw Config**

4. Add the following to `mcp_config.json`:

```json
{
  "mcpServers": {
    "weather": {
      "command": "C:\\FULL\\PATH\\TO\\venv\\Scripts\\python.exe",
      "args": [
        "C:\\FULL\\PATH\\TO\\server.py"
      ]
    }
  }
}
```

---

# Key Concept

This project highlights an important architectural principle of modern AI agents:

> The LLM does not execute your application logic.
> It decides **which tool should run**.

The **MCP server** performs the actual computation and external API calls.

This separation allows AI systems to safely interact with external systems.

---