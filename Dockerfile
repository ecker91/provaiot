# Imagem base
FROM node:18-alpine

# Diretório de trabalho dentro do container
WORKDIR /app

# Copia apenas package.json e package-lock.json primeiro
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do código
COPY . .

# Porta exposta pelo servidor
EXPOSE 3000

# Comando para iniciar a aplicação
CMD ["node", "server.js"]
