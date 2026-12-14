#select the base docker image , name this build stage
FROM node:22-bookworm-slim AS builder

#set the working directory inside the image
WORKDIR /app

#Copy package.json and package-lock.json
COPY package*.json ./

#Install dependencies using the lockfile
RUN npm ci

#Copy backend source code
COPY . .

#Compile TypeScript into JavaScript
RUN npm run build

#start a fresh runtime stage (production runtime)
FROM node:22-bookworm-slim AS production

WORKDIR /app

#set prodction environment
ENV NODE_ENV=production

COPY package*.json ./

#exlude dev dependecies
RUN npm ci --omit=dev

#Copy compiled code from the build stage
COPY --from=builder /app/dist ./dist

#Run the application as a non-root user
USER node

#Default command when the container starts
CMD ["node", "dist/server.js"]