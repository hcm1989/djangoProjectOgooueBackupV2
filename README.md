# Smart HVAC Energy Management — Django Central Unit

**Django web application** that runs on the Raspberry Pi central unit of the Smart HVAC Energy Management system.

This repository contains the backend and frontend code used on the Raspberry Pi to provide:

- Real-time monitoring dashboard
- Control of loads (fans, contactors, etc.)
- MQTT communication with remote ESP32-S2 modules
- Integration with RS485 / Modbus energy meter
- Historical data logging and visualization
- Temperature, humidity, door and status monitoring

It is the software component of the prototype documented in the main repository:

**[Smart-HVAC-Energy-Management](https://github.com/hcm1989/Smart-HVAC-Energy-Management)**

## Dashboard Preview

![Dashboard](images/dashboard.png)

*Main dashboard showing board status, temperature, humidity, remote module data, phase signaling, power voltages and door state.*

## Main Features

- **Real-time overview** of the HVAC electrical board and remote modules
- **Temperature and humidity** gauges
- **Load control** (manual / automatic modes)
- **Status indicators** for phases, 24 VDC, UPS/230 V, lighting and door
- **MQTT integration** for bidirectional communication with ESP32 modules
- **Celery** for background tasks and periodic updates
- **SQLite** database for configuration and historical measurements
- Touchscreen-friendly web interface

## Technology Stack

| Component       | Technology                  |
|-----------------|-----------------------------|
| Backend         | Django (Python)             |
| Real-time       | Django Channels / WebSockets|
| Task queue      | Celery                      |
| Communication   | MQTT, RS485 (Modbus RTU)    |
| Frontend        | HTML, CSS, JavaScript       |
| Database        | SQLite                      |
| Hardware        | Raspberry Pi 4              |

## Project Structure

```
├── manage.py
├── djangoProjectOgooueBackupV2/   # Django project settings
├── polls/                         # Main application (dashboard, models, consumers)
├── polls1/                        # Additional application
├── templates/                     # HTML templates
└── polls/static/                 # CSS, JS and images
```

## Related Repositories

- Full system overview, architecture and prototype photos:  
  **[Smart-HVAC-Energy-Management](https://github.com/hcm1989/Smart-HVAC-Energy-Management)**

- ESP32-S2 remote module firmware:  
  **[ogooue_esp32_mqtt](https://github.com/hcm1989/ogooue_esp32_mqtt/tree/master)**

## Notes

- This code runs on the Raspberry Pi central unit of the prototype.
- Configuration (MQTT broker, certificates, database) should be managed via environment variables or local settings — never commit secrets.
- The user interface was originally developed with Portuguese labels for the thesis prototype. The application logic is language-independent.

---

*Part of the Master's thesis project by Hélder Mateus — Smart HVAC Energy Management System.*
