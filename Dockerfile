FROM node:18-alpine

WORKDIR /app

# Install system dependencies needed for some node packages
RUN apk add --no-cache python3 make g++ git

COPY package.json ./

# Install npm dependencies
RUN npm install

# Copy all source files
COPY . .

EXPOSE 3000 8000

# Start command (we can override this in docker-compose)
CMD ["npm", "run", "start"]
