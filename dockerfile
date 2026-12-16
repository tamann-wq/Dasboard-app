FROM node:20

WORKDIR /dashboard-app

COPY package*.json ./
RUN npm install

COPY . .

ENV VITE_PORT=8000

EXPOSE 8000

CMD ["npm", "run", "dev", "--", "--host"]
