# EcoTrip

Simulador educacional e responsivo para estimar e comparar emissões de viagens. Funciona offline com fatores médios locais e pode receber integrações de rotas e carbono por variáveis de ambiente.

## Executar

```bash
npm install
npm run dev
npm run test
npm run build
```

Copie `.env.example` para `.env` se quiser configurar OpenRouteService ou um provedor ambiental. Nunca publique chaves. APIs chamadas diretamente pelo navegador podem expor credenciais; para produção, prefira um proxy seguro.

## Funcionalidades

- cálculo de ida e ida e volta por passageiro;
- veículos particulares, transporte coletivo, avião e mobilidade ativa;
- comparação visual entre modais e equivalências educativas;
- histórico local, reabertura, exclusão e exportação;
- compartilhamento, tema escuro e layout acessível;
- exemplos prontos e fallback manual sem API.

Os fatores são aproximações centralizadas em `src/data/emissionFactors.ts` e variam conforme país, ocupação, eficiência e metodologia. Os resultados não substituem inventários oficiais.

## Publicação

Gere a build com `npm run build`. O projeto usa licença MIT e está preparado para publicação em serviços de hospedagem estática ou no Sites.
