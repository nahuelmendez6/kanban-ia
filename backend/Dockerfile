# 1. Imagen base
FROM node:20-alpine

# 2. Directorio de trabajo
WORKDIR /app

# 3. Copiar dependencias y construirlas
COPY package*.json ./
RUN npm install

# 4. Copiar el resto del codigo
COPY . .

# 5. Puerto expuesto
EXPOSE 3000

# 6. Comando de inicio
CMD ["npm", "start"]
