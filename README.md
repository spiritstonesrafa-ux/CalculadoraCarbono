# 🌱 EcoTrip — Calculadora de Emissões de Carbono em Viagens

<div align="center">

![CI Status](https://github.com/spiritstonesrafa-ux/CalculadoraCarbono/actions/workflows/ci.yml/badge.svg)
![React 19](https://img.shields.io/badge/react-19.2-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/typescript-5.7-3178C6?logo=typescript&logoColor=white)
![Vitest](https://img.shields.io/badge/tested%20with-vitest-6E9F18?logo=vitest&logoColor=white)
![Tailwind/Modern CSS](https://img.shields.io/badge/style-Modern%20CSS%20%26%20Tokens-38B2AC)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

**Simulador interativo e responsivo para cálculo, comparação multimodal e auditoria de pegada de carbono ($CO_2$) em deslocamentos e viagens urbanas ou aéreas.**

[🚀 Acessar Aplicação Online](https://ecotrip-sustentavel.spiritstonesrafa.chatgpt.site) • [📑 Reportar Bug / Sugestão](https://github.com/spiritstonesrafa-ux/CalculadoraCarbono/issues)

</div>

---

## 🌟 Destaques da Aplicação

O **EcoTrip** combina rigor matemático em fatores de emissão com uma interface intuitiva, acessível e orientada a dados:

- 📊 **Análise Multimodal Comparativa**:
  - Simula e compara emissões entre **Veículos Particulares** (Gasolina, Etanol, Diesel, Híbrido, Elétrico), **Transporte Coletivo** (Ônibus, Metrô, Trem), **Aviação Comercial** (Voo Doméstico e Internacional) e **Mobilidade Ativa** (Bicicleta, Caminhada).
  - Cálculo inteligente por passageiro, considerando ocupação média do veículo e viagens de ida ou ida e volta.
- 📈 **Visualização de Dados com Recharts**:
  - Gráficos comparativos dinâmicos e equivalências educativas da vida real (ex: árvores necessárias para neutralização, dias de consumo elétrico residencial).
- 💾 **Histórico & Gestão de Dados (Offline First)**:
  - Armazenamento em `localStorage` com suporte a reabertura de simulações, exclusão unitária e exportação estruturada.
- ♿ **Acessibilidade & UX Moderna**:
  - Suporte completo a **Tema Claro/Escuro**, validação rigorosa de formulários com **React Hook Form + Zod** e ícones elegantes com **Lucide React**.

---

## 🔬 Metodologia & Fatores de Emissão

Os fatores de emissão baseiam-se em médias metodológicas do **GHG Protocol** e **IPCC**, centralizados e desacoplados em `src/data/emissionFactors.ts`:

| Modal de Transporte | Fator Médio Estimado | Unidade |
| :--- | :--- | :--- |
| **Carro a Gasolina** | `0.192` | $kg\ CO_2 / km$ |
| **Carro a Etanol** | `0.070` *(Foco renovável)* | $kg\ CO_2 / km$ |
| **Carro Elétrico (EV)** | `0.045` *(Mix de rede)* | $kg\ CO_2 / km$ |
| **Ônibus Urbano** | `0.089` | $kg\ CO_2 / pass \cdot km$ |
| **Metrô / Trem** | `0.035` | $kg\ CO_2 / pass \cdot km$ |
| **Voo Comercial** | `0.150` – `0.255` *(com fator RFI)* | $kg\ CO_2 / pass \cdot km$ |
| **Bicicleta / Caminhada** | `0.000` | $kg\ CO_2 / km$ |

---

## 📐 Arquitetura & Estrutura do Projeto

Construído com **React 19 + TypeScript + Vite/Vinext**:

```text
.
├── .github/workflows/
│   └── ci.yml                 # Pipeline de CI (Vitest automatizado em Node 18, 20, 22)
├── src/
│   ├── components/            # Componentes React modularizados
│   │   ├── Calculator.tsx     # Formulário de entrada com Zod e Hook Form
│   │   ├── Results.tsx        # Renderização de gráficos Recharts e equivalências
│   │   ├── ContentSections.tsx# Seções educativas sobre pegada ecológica
│   │   ├── Header.tsx         # Barra de navegação e alternador de tema
│   │   └── Hero.tsx           # Chamada principal com badge interativo
│   ├── data/
│   │   └── emissionFactors.ts # Constantes e coeficientes de conversão de CO2
│   ├── hooks/
│   │   └── useHistory.ts      # Custom Hook para persistência local de simulações
│   ├── types/
│   │   └── index.ts           # Interfaces e tipos estritos TypeScript
│   └── utils/
│       ├── calculations.ts    # Algoritmos matemáticos de emissão
│       └── calculations.test.ts # Suíte de testes unitários com Vitest
├── vitest.config.ts           # Configuração da suíte de testes
└── vite.config.ts             # Configuração do bundler Vite
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) v18 ou superior instalado.

### 1. Clonar o repositório
```bash
git clone https://github.com/spiritstonesrafa-ux/CalculadoraCarbono.git
cd CalculadoraCarbono
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Executar os testes automatizados
```bash
npm test
```

### 4. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Abra `http://localhost:3000` no seu navegador.

---

## 🧪 Cobertura de Testes Automatizados

A suíte executada com **Vitest** garante confiabilidade matemática nos seguintes cenários:
- [x] Cálculo proporcional por distância e passageiros.
- [x] Multiplicador correto para trajetos de Ida e Volta (`roundTrip`).
- [x] Precisão em modais de emissão zero (Bicicleta e Caminhada).
- [x] Equivalência precisa de árvores necessárias para neutralização do carbono gerado.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](./LICENSE) para mais detalhes.

---

<div align="center">
  Desenvolvido por <b>spiritstonesrafa-ux</b> com foco em sustentabilidade e engenharia de software.
</div>