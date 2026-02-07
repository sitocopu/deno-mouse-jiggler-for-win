# Mouse Jiggler for Windows

A lightweight, high-performance system utility built with Deno and Windows FFI (Foreign Function Interface). This tool prevents Windows session lock, sleep mode, or screen dimming by simulating subtle hardware mouse movements and updating the system's execution state.

# 🚀 Features

- **Low Footprint**: No heavy dependencies; uses Deno's native FFI to communicate directly with user32.dll and kernel32.dll.
- **Hardware Simulation**: Uses mouse_event to inject input at the driver level."
- **Anti-Sleep**: Implements SetThreadExecutionState to inform Windows that the system and display are in use.
- **Zero Install**: Can be compiled into a single, portable .exe file.