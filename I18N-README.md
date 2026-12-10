# Portfólio — atualização consolidada PT-BR / EN

Extraia na raiz do projeto, substituindo os arquivos correspondentes. Inclui o pacote 01. Não substitua a pasta src inteira; faça mesclagem. Faça backup ou commit antes.

## Validação

Execute npm run build; se passar, npm run preview. Confira /, /en/, /projetos/, /en/projects/, os dois projetos e os dois serviços em ambos os idiomas. Teste filtros, galerias, navegação, contato, desktop/mobile e SEO. Não publique antes da validação.

## Novo projeto

1. Crie o Markdown original em src/content/projects/<id>.md com o schema atual.
2. Para publicar em inglês, crie src/content/project-translations/en/<id>.md com o mesmo nome e campos title, summary, coverAlt (opcional) e gallery (alt/caption, sem src). Traduza o corpo Markdown.
3. Mantenha a mesma ordem e quantidade de itens da galeria em ambos. Os caminhos de imagens, tecnologias, status, links e flags vêm exclusivamente do original. Se alterar a ordem das imagens, ajuste a tradução também.
4. Projetos sem tradução só aparecem em português; o seletor e hreflang não anunciam rota inexistente.
5. Atualize dicionários src/i18n/pt-br.ts, en.ts e copy.ts conforme necessário; serviços em src/data/services.ts. IDs internos e slugs permanecem estáveis.

## Preferência

O idioma escolhido fica em localStorage (portfolio-language) e é indicado no seletor; a URL explícita tem prioridade. Sem redirecionamento por localização ou preferência.

## Limites

Verificações locais do pacote: sintaxe TypeScript dos blocos Astro/TS, imports relativos, mapeamento de rotas e frontmatter/arquivos de imagens. Não foi possível executar o compilador Astro/build: dependências não disponíveis no cache e Node local 22.16.0 abaixo de >=22.22.0. Validação de execução e responsividade ainda pendente. Screenshots existentes permanecem em português; o Funilador em si não foi modificado.
