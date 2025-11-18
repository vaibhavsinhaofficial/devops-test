FROM node:16
WORKDIR /index
COPY . .
RUN npm install
CMD ["node", "index.js"]
