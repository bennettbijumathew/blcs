FROM node:20-alpine

WORKDIR /app
COPY . .
RUN npm install --frozen-lockfile
RUN npm run build

EXPOSE 3001
CMD ["npm", "start"]