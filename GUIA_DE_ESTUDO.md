# Guia de estudo do projeto (para você, Eduardo)

Este arquivo explica cada parte do projeto. Leia antes de uma entrevista: você precisa saber explicar tudo com suas palavras.

## 1. O que é o Playwright
Ferramenta da Microsoft que controla o navegador por código: abre páginas, clica, digita e confere resultados.
Concorrentes: Cypress e Selenium. Vantagens do Playwright: espera automática pelos elementos, vários navegadores, trace (gravação passo a passo) e é rápido.

## 2. Estrutura
- `playwright.config.ts`: configuração geral.
  - `baseURL`: permite escrever `page.goto('/')` em vez da URL inteira.
  - `testIdAttribute: 'data-test'`: o site marca os elementos com `data-test="..."`, então `getByTestId('login-button')` encontra o botão.
  - `trace`, `screenshot`, `video`: guardam evidência só quando um teste falha.
  - `retries: 2` no CI: repete um teste que falhou por instabilidade de rede.
- `pages/`: **Page Object Model**. Cada página do site vira uma classe com seus elementos (locators) e ações (métodos). Se o site mudar um botão, você corrige em um lugar só, não em 20 testes.
- `tests/`: os testes. Cada arquivo `.spec.ts` é uma área (login, carrinho...).
- `docs/`: plano de teste e bugs. Mostra que você sabe a parte de QA, não só código.

## 3. Conceitos que aparecem nos testes
| Conceito | Exemplo no projeto | O que dizer na entrevista |
|---|---|---|
| `test.describe` | `test.describe('Login', ...)` | Agrupa testes da mesma funcionalidade |
| `beforeEach` | login antes de cada teste do carrinho | Prepara o estado; cada teste é independente |
| Locator | `page.getByTestId('username')` | Forma de achar um elemento; prefiro atributos de teste porque não mudam com o layout |
| `expect` web-first | `await expect(badge).toHaveText('2')` | Espera até 5s o texto aparecer; evita `sleep` e testes instáveis (flaky) |
| Data-driven | tabela `invalidCases` no login | Mesmo teste com várias entradas; é a técnica de partição de equivalência do CTFL na prática |
| `test.fail()` | `known-bugs.spec.ts` | Bug conhecido: o teste deve falhar. Se o bug for corrigido, o Playwright avisa |
| `toBeCloseTo` | cálculo do total | Compara números com casas decimais sem erro de arredondamento |

## 4. Ligação com o CTFL (ISTQB)
- **Técnicas caixa-preta**: partição de equivalência (usuário válido / bloqueado / senha errada) e campos obrigatórios.
- **Níveis de teste**: são testes de sistema / ponta a ponta (E2E).
- **Teste exploratório**: foi assim que os 4 bugs foram encontrados.
- **Teste de regressão**: `known-bugs.spec.ts`.
- **Relatório de defeito**: `BUG_REPORTS.md` tem passos, resultado esperado, resultado obtido, severidade e prioridade.

## 5. Comandos
```
npm test              # roda tudo
npm run test:headed   # vê o navegador abrindo
npm run test:ui       # modo visual, ótimo para estudar passo a passo
npx playwright test tests/login.spec.ts   # um arquivo só
npx playwright codegen https://www.saucedemo.com   # grava seus cliques e gera código
npm run report        # abre o relatório HTML
```

## 6. Exercícios para você fazer sozinho (e commitar)
1. Teste que o botão "Continue Shopping" do carrinho volta para a lista de produtos.
2. Teste de ordenação de nome A→Z (`sortBy('az')`).
3. Teste do menu lateral: "Logout" volta para a tela de login.
4. Teste da página de detalhes: clicar no nome do produto abre a página com o mesmo preço.
5. Rode no Firefox: adicione um projeto `firefox` no `playwright.config.ts`.

Commits feitos por você ao longo das semanas mostram evolução no GitHub, o que recrutador gosta de ver.

## 7. Perguntas comuns em entrevista
- **Por que Page Object?** Reuso e manutenção: mudança de tela é corrigida em um lugar.
- **Como evita teste instável (flaky)?** Locators estáveis (`data-test`), asserções que esperam sozinhas, testes independentes, nada de `waitForTimeout`.
- **O que faz quando um teste falha no CI?** Baixo o relatório HTML, abro o trace, vejo screenshot/vídeo e decido se é bug do produto ou do teste.
- **Manual ou automatizado?** Automatizo o que é repetitivo e estável (regressão); exploratório continua manual, foi como achei os bugs.
