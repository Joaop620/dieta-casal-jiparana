# Rotina e Mercado · Ji-Paraná

Aplicação web para organizar a rotina alimentar de um casal e controlar as compras de supermercado em Ji-Paraná (RO), com cálculo de orçamento, divisão de porções e suporte offline para usar dentro do mercado.

**No ar:** [joaop620.github.io/dieta-casal-jiparana](https://joaop620.github.io/dieta-casal-jiparana/)

## Stack

- HTML5, CSS3 e JavaScript puro (sem dependências externas ou etapa de build)
- Persistência local em `localStorage` com exportação e importação em JSON
- Gráficos de distribuição e evolução de peso em SVG
- Cronômetro de cozinha com Web Audio API
- PWA com `manifest.json` e Service Worker para acesso sem internet

## O que tem no projeto

| Seção | Conteúdo |
| --- | --- |
| Compras | Lista por período (7, 18 ou 30 dias), edição de quantidade e preço unitário, controle de despensa, comparador R$/kg, modo corredor para celular e histórico de gastos |
| Cardápio | Metas diárias e macros individuais, controle de hidratação, substituições por refeição e receitas rápidas |
| Semana e peso | Cardápio editável de segunda a domingo, registro de pesagens, gráfico em SVG e contador de dias seguidos |
| Marmitas | Cálculo de quantidades cruas para 3, 5 ou 7 dias, etiquetas de pesagem pronta, mapa de geladeira/freezer e cronômetro |
| Mercados | Roteiro por atacarejo, açougue em oferta, feiras livres e lojas a granel de Ji-Paraná com indicação do dia da semana |

## Estrutura

```text
index.html
styles.css
data.js
app.js
manifest.json
icon.svg
sw.js
```

## Uso local

Abra o `index.html` direto no navegador ou sirva a pasta com qualquer servidor estático. Todos os dados ficam salvos no próprio navegador.
