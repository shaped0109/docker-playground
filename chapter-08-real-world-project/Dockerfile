# Use official Node.js LTS image
FROM node:25-alpine

# Set working directory inside container
WORKDIR /app

# Copy dependency files first (for cache efficiency)
COPY package*.json ./

# Copy application source code
COPY . .

# Install dev dependencies
RUN npm install
RUN npm run build 

# Install dependencies
RUN npm install --production

# Expose app port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]