
#!/bin/bash

set -e

echo "Iniciando deploy da aplicacao..."

cd /var/www/pipeline-ci-cd

echo "Atualizando arquivos..."
git pull origin main

echo "Instalando dependencias..."
npm ci

echo "Executando testes..."
npm test

echo "Reiniciando aplicacao..."
pm2 restart pipeline-ci-cd || pm2 start server.js --name pipeline-ci-cd

echo "Deploy finalizado com sucesso!"
