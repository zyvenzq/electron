# ZYVENN NAMEGEN

Aplicativo desktop Electron para gerar as 456.976 combinações de quatro letras (`aaaa` até `zzzz`).

## Recursos
- Geração em lotes ou geração de todas as combinações.
- Exportação de JSON com os campos `username` e `availability`.
- Exportação TXT.
- Exibição dos 250 resultados mais recentes para manter a interface leve.
- Dados de disponibilidade simulados de forma determinística.

## Importante: simulação
O aplicativo **não consulta o Discord**. Os valores `available` e `unavailable` são fictícios e não indicam disponibilidade real. Não utiliza token de usuário, self-bot ou endpoints não oficiais.

## Executar
Requer Node.js e npm:
```bash
cd zyvenn-namegen
npm install
npm start
```

## Instalador Windows
```bash
npm run build:win
```
O instalador será criado na pasta `dist`.
