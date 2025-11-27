FROM node:20

WORKDIR /dashboard-app

COPY . .

RUN npm install

CMD ["npm", "run", "dev"]
