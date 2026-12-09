# Cardápio Sorveteria (backend + frontend + app mobile PWA)

## Rodar local
    npm install
    ADMIN_PASSWORD=minhasenha npm start
Abra http://localhost:3000 — painel do dono em http://localhost:3000/#admin

## Variáveis de ambiente
- ADMIN_PASSWORD  senha do painel (obrigatória em produção)
- STORE_NAME      nome da sorveteria
- WHATSAPP        número com DDI+DDD (ex: 5513999999999)
- DATA_FILE       caminho do JSON de dados (opcional)

## Deploy no Render
1. Suba esta pasta para um repositório no GitHub.
2. Render > New > Blueprint (usa o render.yaml) ou New > Web Service.
   Build: npm install | Start: npm start
3. Defina as variáveis acima em Environment.
Atenção: no plano grátis o disco é apagado a cada deploy/reinício.
Para manter os dados, adicione um Disk (pago) montado em /data e defina DATA_FILE=/data/menu.json.

## App no celular
Abra o link no celular > menu do navegador > "Adicionar à tela inicial".
