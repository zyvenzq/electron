# ZYVENN NAMEGEN

Aplicativo desktop em Electron para gerar nomes aleatórios de quatro caracteres.

## Recursos
- Letras minúsculas, números ou ambos.
- Geração em lotes de 1 a 500 nomes.
- Evita repetições durante a sessão atual.
- Copia um nome ou todos os resultados.
- Não acessa o Discord nem verifica disponibilidade de nomes.

## Executar em desenvolvimento

Requer Node.js e npm.

```bash
cd zyvenn-namegen
npm install
npm start
```

## Gerar instalador para Windows

```bash
npm run build:win
```

O instalador será criado na pasta `dist`.
