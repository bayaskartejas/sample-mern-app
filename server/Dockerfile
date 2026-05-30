FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install
ENV DB_USER=root
ENV DB_PASSWORD=manager
ENV DB_NAME=cpac_db
ENV DB_HOST=my-sql
EXPOSE 5000
CMD ["node", "server.js"]