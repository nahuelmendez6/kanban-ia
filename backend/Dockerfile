# 1. Imagen base
FROM node:20

# 2. Directorio de trabajo
WORKDIR /app

# 3. Copiar dependencias y construirlas
COPY package*.json ./
RUN npm install

# 4. Copiar el resto del codigo
COPY . .

# 5. Generar Prisma Client
RUN npx prisma generate

RUN ls -la node_modules/.prisma

# 6. Puerto expuesto
EXPOSE 4000

# 7. Comando de inicio
CMD ["npm", "start"]
