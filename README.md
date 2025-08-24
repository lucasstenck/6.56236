# 📸 Captura de Página Web para PDF

Este projeto permite capturar screenshots de páginas web completas e convertê-las para PDF usando HTML2Canvas e jsPDF.

## 🚀 Funcionalidades

### 1. **Captura de Página Completa**
- Captura toda a página web, incluindo conteúdo que não está visível na tela
- Ideal para páginas longas com scroll
- Mantém a formatação e layout original

### 2. **Captura de Área Visível**
- Captura apenas o que está sendo exibido na tela atual
- Mais rápido que a captura completa
- Útil para capturar seções específicas visíveis

### 3. **Captura de Seção Específica**
- Permite selecionar elementos específicos da página
- Use seletores CSS para identificar áreas
- Exemplos: `.main-content`, `#radarChart`, `.demo-section`

## 📁 Arquivos do Projeto

- `index.html` - Página principal com a avaliação NIST (já inclui funcionalidade de captura)
- `script.js` - Código JavaScript com as funções de captura
- `style.css` - Estilos CSS para os botões e interface
- `demo.html` - Página de demonstração para testar a funcionalidade
- `README.md` - Este arquivo com instruções

## 🛠️ Como Usar

### Opção 1: Usar na Página Principal (index.html)
1. Abra `index.html` no navegador
2. Os botões de captura aparecerão no canto superior direito
3. Escolha o tipo de captura desejado:
   - **📄 Capturar Página Completa** - Para toda a página
   - **👁️ Capturar Área Visível** - Para área atual
   - **✂️ Capturar Seção** - Para elemento específico

### Opção 2: Usar a Página de Demo (demo.html)
1. Abra `demo.html` no navegador
2. Teste as funcionalidades com conteúdo de exemplo
3. Ideal para entender como funciona antes de usar na página principal

## 🔧 Configuração

### Bibliotecas Necessárias
O projeto já inclui as bibliotecas necessárias via CDN:

```html
<!-- HTML2Canvas para captura de screenshots -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>

<!-- jsPDF para geração de PDFs -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"></script>
```

### Instalação Local (Opcional)
Se preferir usar versões locais:

```bash
npm install html2canvas jspdf
```

## 📱 Compatibilidade

- ✅ **Navegadores Modernos**: Chrome, Firefox, Safari, Edge
- ✅ **Dispositivos Móveis**: Responsivo para tablets e smartphones
- ✅ **HTML5 Canvas**: Requer suporte a Canvas API
- ❌ **Navegadores Antigos**: IE11 e anteriores não são suportados

## 🎯 Casos de Uso

### 1. **Relatórios e Documentação**
- Capturar relatórios web para arquivamento
- Converter dashboards para PDF
- Salvar formulários preenchidos

### 2. **Captura de Conteúdo**
- Screenshots de páginas de notícias
- Captura de gráficos e visualizações
- Salvamento de páginas de produtos

### 3. **Aplicações Empresariais**
- Relatórios de avaliação (como o exemplo NIST)
- Dashboards de métricas
- Documentação técnica

## ⚙️ Personalização

### Modificar Estilos dos Botões
Edite o arquivo `style.css`:

```css
.capture-btn {
    /* Personalize cores, tamanhos, etc. */
    background: linear-gradient(135deg, #sua-cor, #sua-cor-escura);
    border-radius: 15px; /* Bordas mais arredondadas */
    font-size: 18px; /* Texto maior */
}
```

### Alterar Posição dos Botões
```css
.capture-buttons-container {
    top: 50px; /* Distância do topo */
    right: 50px; /* Distância da direita */
    /* ou use left: 20px para posicionar à esquerda */
}
```

### Modificar Nomes dos Arquivos PDF
No arquivo `script.js`:

```javascript
// Altere o nome do arquivo salvo
pdf.save('meu-relatorio.pdf');
```

## 🚨 Limitações e Considerações

### 1. **Tamanho da Página**
- Páginas muito longas podem demorar para processar
- Considere dividir páginas muito grandes em seções

### 2. **Conteúdo Dinâmico**
- Elementos que mudam dinamicamente podem não ser capturados corretamente
- Aguarde o carregamento completo antes de capturar

### 3. **Fontes e Estilos**
- Algumas fontes personalizadas podem não ser renderizadas
- Estilos CSS complexos podem ter pequenas diferenças

### 4. **Imagens Externas**
- Imagens de outros domínios podem não ser capturadas devido a CORS
- Use `useCORS: true` nas opções do HTML2Canvas

## 🔍 Solução de Problemas

### Erro: "Elemento não encontrado"
- Verifique se o seletor CSS está correto
- Use o inspetor do navegador para confirmar o seletor

### Erro: "Erro ao gerar PDF"
- Verifique se as bibliotecas estão carregando
- Abra o console do navegador para mais detalhes
- Certifique-se de que a página está completamente carregada

### PDF com qualidade baixa
- Aumente o valor de `scale` nas opções do HTML2Canvas
- Exemplo: `scale: 2` para qualidade dupla

### Botões não aparecem
- Verifique se o JavaScript está carregando
- Confirme se não há erros no console
- Verifique se o elemento `.first-page` existe na página

## 📚 Recursos Adicionais

### Documentação das Bibliotecas
- [HTML2Canvas Documentation](https://html2canvas.hertzen.com/)
- [jsPDF Documentation](https://artskydj.github.io/jsPDF/docs/)

### Exemplos de Seletores CSS
```css
/* Por classe */
.main-content
.sidebar
.header

/* Por ID */
#radarChart
#mainContent
#sidebar

/* Por tipo de elemento */
h1, h2, h3
table
form

/* Combinados */
.main-content .chart
#sidebar .widget
```

## 🤝 Contribuição

Para contribuir com o projeto:

1. Faça um fork do repositório
2. Crie uma branch para sua feature
3. Implemente as mudanças
4. Teste em diferentes navegadores
5. Envie um pull request

## 📄 Licença

Este projeto está sob licença MIT. Sinta-se livre para usar, modificar e distribuir.

## 📞 Suporte

Se encontrar problemas ou tiver dúvidas:

1. Verifique o console do navegador para erros
2. Confirme se todas as bibliotecas estão carregando
3. Teste em diferentes navegadores
4. Abra uma issue no repositório

---

**Desenvolvido com ❤️ para facilitar a captura de conteúdo web e conversão para PDF**
