# Simple Socket Chat Server
This is a simple TCP chat server built with Node.js, as per the AlgoKart backend internship assignment. It uses only the standard net library and no external frameworks.

Features
Handles multiple concurrent clients.

User login with unique username validation (LOGIN <username>).

Broadcast messaging to all users (MSG <text>).

Disconnect notifications (INFO <username> disconnected).

How to Run the Server
Prerequisites: You must have Node.js installed (v18 or higher recommended).

Clone/Download: Get the server.js file.

Start the Server: Open your terminal in the same directory as the file and run:

Bash

node server.js
The server will start and listen on port 4000.

How to Connect (as a Client)
You can use netcat (nc) or telnet from your terminal.

Bash

# Example using netcat
nc localhost 4000
Bash

# Example using telnet
telnet localhost 4000
Protocol
Login: LOGIN <username>

OK (On success)

ERR username-taken (If username is in use)

Message: MSG <text>

Broadcasts MSG <username> <text> to all users.

Notifications:

INFO <username> joined

INFO <username> disconnected

Screen Recording
YT channel : @codesniperman
https://youtu.be/tAGD5jFO0fA