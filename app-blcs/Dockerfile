FROM node:20-alpine

WORKDIR /app
COPY . .
RUN apk add --no-cache zip
RUN npm install --frozen-lockfile
RUN npm run build

EXPOSE 3001
CMD ["npm", "start"]