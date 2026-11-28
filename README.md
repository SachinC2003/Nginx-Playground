Nginx Playground 🚀

A hands-on project to learn and experiment with Nginx, Docker, Docker Compose, Reverse Proxy, Load Balancing, Rate Limiting, and HTTPS/SSL configuration.

The main goal of this project is to understand how Nginx works as a web server and reverse proxy, and how it manages incoming traffic between multiple backend application instances.

📁 Project Structure
text
nginx-playground/
│
├── docker-compose.yml
│
├── app/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── nginx/
│   ├── nginx.conf
│   ├── conf.d/
│   │   └── default.conf
│   └── certs/
│       ├── server.key
│       └── server.crt
│
├── static/
│   └── index.html
│
├── .gitignore
└── README.md

🛠️ Technologies Used
Nginx – Web server and reverse proxy.
Node.js – Backend application.
Docker – Containerization.
Docker Compose – Multi-container orchestration.
OpenSSL – Generating self-signed SSL certificates.
Git & GitHub – Version control and project management.
✨ Concepts I'm Learning
1. Reverse Proxy

Understanding how Nginx receives incoming client requests and forwards them to backend Node.js application servers.

2. Load Balancing

Distributing incoming requests across multiple backend application instances using Nginx upstream configuration.

3. Rate Limiting

Controlling the number of requests a client can make within a specific time interval using Nginx rate-limiting directives.

4. HTTPS / SSL Configuration

Configuring HTTPS using self-signed SSL certificates generated with OpenSSL.

5. Static File Serving

Serving static HTML files directly through Nginx.

6. Docker Networking

Understanding how containers communicate with each other through Docker Compose networks.

🚀 Getting Started
Prerequisites

Make sure you have installed:

Docker Desktop
Git
OpenSSL (for generating SSL certificates)
1. Clone the Repository
bash
git clone https://github.com/SachinC2003/Nginx-Playground.git
cd Nginx-Playground

2. Generate SSL Certificates

Create the certificates directory if it doesn't exist:

powershell
New-Item -ItemType Directory -Force -Path nginx/certs


Generate a self-signed SSL certificate:

powershell
openssl req -x509 -nodes -days 365 `
-newkey rsa:2048 `
-keyout nginx/certs/server.key `
-out nginx/certs/server.crt `
-subj "/CN=localhost" `
-addext "subjectAltName=DNS:localhost,IP:127.0.0.1"


Note: The generated certificates are for local development and testing only.

3. Start the Containers
bash
docker compose up -d --build

4. Check Running Containers
bash
docker compose ps

5. View Container Logs
bash
docker compose logs -f

6. Stop the Containers
bash
docker compose down

🧪 Testing
Test HTTP
bash
curl.exe -I http://localhost/

Test HTTPS
bash
curl.exe -k -I https://localhost/

Test Backend API
bash
curl.exe -ks https://localhost/api/info

Test Multiple Requests

Using PowerShell:

powershell
1..20 | ForEach-Object {
    curl.exe -ks https://localhost/api/info
}


The API response includes information about the application instance and hostname, which helps observe how requests are handled by backend containers.

📚 Learning Objectives
Understand Nginx configuration files and directives.
Learn how reverse proxying works.
Configure upstream servers.
Understand round-robin load balancing.
Implement request rate limiting.
Configure HTTPS and SSL certificates.
Understand Docker Compose networking.
Debug Nginx and application containers.
Explore HTTP request and response headers.
🔐 Security Notes
SSL certificates and private keys are excluded from Git.
Self-signed certificates are intended for local testing.
Never commit private keys, passwords, or environment secrets.
Production deployments should use certificates issued by a trusted Certificate Authority.
🎯 Project Goal

This is a continuous learning project. I'll keep experimenting with different Nginx configurations, Docker networking concepts, traffic management techniques, and backend deployment strategies to build a stronger understanding of DevOps and infrastructure.

Author: Sachin

Status: 🚧 Learning & Experimenting