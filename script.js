const ctx = document.getElementById('radarChart');

const data = {
    labels: [
        'Identify',
        'Protect',
        'Detect',
        'Respond',
        'Recover',
        'Govern'
    ],
    datasets: [{
        label: 'Assessment Result',
        data: [50, 25, 20, 30, 50, 45],
        fill: true,
        backgroundColor: 'rgba(0, 114, 206, 0.2)',
        borderColor: '#0072CE',
        pointBackgroundColor: '#0072CE',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#0072CE',
        borderWidth: 2,
        tension: 0.1
    }]
};

const config = {
    type: 'radar',
    data: data,
    options: {
        scales: {
            r: {
                angleLines: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                },
                pointLabels: {
                    color: '#555',
                    font: {
                        size: 11
                    }
                },
                ticks: {
                    backdropColor: 'transparent',
                    color: '#555',
                    stepSize: 10,
                    font: {
                        size: 10
                    }
                },
                suggestedMin: 0,
                suggestedMax: 100
            }
        },
        elements: {
            line: {
                borderWidth: 2
            }
        },
        plugins: {
            legend: {
                display: false
            }
        }
    }
};

const myRadarChart = new Chart(ctx, config);

// Função para aplicar cores automáticas aos status labels baseadas no percentual
function aplicarCoresAutomaticas() {
    // Seleciona todos os elementos de status label
    const statusLabels = document.querySelectorAll('.compliance-bar-section .bar-status');
    
    statusLabels.forEach(label => {
        // Procura pelo percentual no texto da barra de conformidade
        const complianceSection = label.closest('.compliance-bar-section');
        if (complianceSection) {
            const percentageElement = complianceSection.querySelector('.bar-percentage');
            if (percentageElement) {
                const percentageText = percentageElement.textContent.trim();
                const percentage = parseInt(percentageText.replace('%', ''));
                
                if (!isNaN(percentage)) {
                    // Remove classes anteriores
                    label.classList.remove('percent-alto', 'percent-medio', 'percent-baixo');
                    
                    // Aplica a classe apropriada baseada no percentual
                    if (percentage >= 75) {
                        label.classList.add('percent-alto');
                    } else if (percentage >= 50) {
                        label.classList.add('percent-medio');
                    } else {
                        label.classList.add('percent-baixo');
                    }
                    
                    // Também aplica o atributo data-percent para CSS específico
                    label.setAttribute('data-percent', percentage);
                }
            }
        }
    });
}

// Executa a função quando a página carrega
document.addEventListener('DOMContentLoaded', aplicarCoresAutomaticas);

// Executa a função quando há mudanças no DOM (para conteúdo dinâmico)
const observer = new MutationObserver(aplicarCoresAutomaticas);
observer.observe(document.body, { childList: true, subtree: true });

// Função para gerar PDF com as 14 páginas especificadas
function generatePDF() {
    const button = document.getElementById('pdfDownloadBtn');
    button.classList.add('loading');
    
    // Cria o modal de progresso
    createProgressModal();
    
    // Atualiza o progresso
    updateProgress(0, 'Iniciando geração do PDF...');
    
    // Gera o PDF usando as páginas do arquivo separado
    generatePDFWithPages(PDF_PAGES, button);
}

// Função para criar o modal de progresso
function createProgressModal() {
    const modal = document.createElement('div');
    modal.className = 'pdf-progress-modal';
    modal.innerHTML = `
        <div class="pdf-progress-content">
            <h3>Gerando PDF</h3>
            <div class="pdf-progress-bar">
                <div class="pdf-progress-fill" id="progressFill"></div>
            </div>
            <div class="pdf-progress-text" id="progressText">Iniciando...</div>
            <button class="pdf-progress-close" onclick="closeProgressModal()">Fechar</button>
        </div>
    `;
    document.body.appendChild(modal);
    modal.classList.add('show');
}

// Função para atualizar o progresso
function updateProgress(percent, text) {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    if (progressFill) progressFill.style.width = percent + '%';
    if (progressText) progressText.textContent = text;
}

// Função para fechar o modal de progresso
function closeProgressModal() {
    const modal = document.querySelector('.pdf-progress-modal');
    if (modal) {
        modal.remove();
    }
}

// Função para gerar PDF com as páginas
function generatePDFWithPages(pages, button) {
    // Verifica se jsPDF está disponível
    if (typeof jsPDF === 'undefined') {
        // Se jsPDF não estiver disponível, usa a API nativa do navegador
        generatePDFNative(pages, button);
    } else {
        // Se jsPDF estiver disponível, usa ele
        generatePDFWithJsPDF(pages, button);
    }
}

// Função para gerar PDF usando a API nativa do navegador
function generatePDFNative(pages, button) {
    updateProgress(10, 'Preparando conteúdo...');
    
    // Cria um documento HTML temporário
    const tempDoc = document.implementation.createHTMLDocument();
    const tempBody = tempDoc.body;
    
    // Adiciona os estilos CSS inline para PDF
    tempDoc.head.innerHTML = PDF_STYLES;
    
    // Adiciona cada página
    pages.forEach((pageContent, index) => {
        const pageDiv = tempDoc.createElement('div');
        pageDiv.className = 'page';
        pageDiv.innerHTML = pageContent;
        tempBody.appendChild(pageDiv);
    });
    
    updateProgress(30, 'Convertendo para PDF...');
    
    // Usa a API de impressão do navegador
    setTimeout(() => {
        updateProgress(50, 'Abrindo visualizador de impressão...');
        
        // Abre a janela de impressão
        const printWindow = window.open('', '_blank');
        printWindow.document.write(tempDoc.documentElement.outerHTML);
        printWindow.document.close();
        
        // Aguarda os estilos carregarem
        setTimeout(() => {
            updateProgress(80, 'Finalizando...');
            
            // Força a aplicação dos estilos
            printWindow.document.body.style.cssText = 'background: white !important; color: black !important;';
            
            // Abre a impressão
            printWindow.print();
            
            setTimeout(() => {
                updateProgress(100, 'PDF gerado com sucesso!');
                button.classList.remove('loading');
                closeProgressModal();
            }, 1000);
        }, 1000);
    }, 1000);
}

// Função para gerar PDF usando jsPDF (se disponível)
function generatePDFWithJsPDF(pages, button) {
    updateProgress(10, 'Inicializando jsPDF...');
    
    try {
        const { jsPDF } = window.jsPDF;
        const doc = new jsPDF();
        
        updateProgress(20, 'Processando páginas...');
        
        pages.forEach((pageContent, index) => {
            if (index > 0) doc.addPage();
            
            // Converte HTML para texto simples para o PDF
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = pageContent;
            const textContent = tempDiv.textContent || tempDiv.innerText || '';
            
            // Adiciona o conteúdo da página
            doc.setFontSize(12);
            doc.text(textContent.substring(0, 1000), 20, 20);
        });
        
        updateProgress(90, 'Salvando PDF...');
        
        // Salva o PDF
        doc.save('avaliacao-nist-cybersecurity.pdf');
        
        updateProgress(100, 'PDF gerado com sucesso!');
        button.classList.remove('loading');
        
        setTimeout(() => {
            closeProgressModal();
        }, 1000);
        
    } catch (error) {
        updateProgress(100, 'Erro ao gerar PDF: ' + error.message);
        button.classList.remove('loading');
    }
}

// Adiciona o evento de clique ao botão
document.addEventListener('DOMContentLoaded', function() {
    const pdfButton = document.getElementById('pdfDownloadBtn');
    if (pdfButton) {
        pdfButton.addEventListener('click', generatePDF);
    }
});

// Função auxiliar para obter a referência correta do jsPDF
function getJsPDF() {
    // Tenta diferentes formas de acessar o jsPDF
    if (typeof window.jsPDF !== 'undefined' && window.jsPDF.jsPDF) {
        return window.jsPDF.jsPDF;
    } else if (typeof window.jsPDF !== 'undefined') {
        return window.jsPDF;
    } else if (typeof jsPDF !== 'undefined') {
        return jsPDF;
    } else if (typeof window.jspdf !== 'undefined') {
        return window.jspdf.jsPDF;
    } else {
        throw new Error('jsPDF não está disponível. Verifique se a biblioteca foi carregada corretamente.');
    }
}

// Função para extrair texto da página
function extractTextFromPage() {
    // Função recursiva para extrair texto de todos os elementos
    function extractTextFromElement(element) {
        let text = '';
        
        // Se for um elemento de texto, retorna o texto
        if (element.nodeType === Node.TEXT_NODE) {
            const trimmed = element.textContent.trim();
            if (trimmed) {
                text += trimmed + ' ';
            }
        } else if (element.nodeType === Node.ELEMENT_NODE) {
            // Para elementos, processa filhos recursivamente
            for (let child of element.children) {
                text += extractTextFromElement(child);
            }
            
            // Adiciona texto direto do elemento se houver
            if (element.textContent) {
                const directText = element.textContent.trim();
                if (directText && !text.includes(directText)) {
                    text += directText + ' ';
                }
            }
        }
        
        return text;
    }
    
    // Extrai texto do corpo da página
    const bodyText = extractTextFromElement(document.body);
    
    // Remove espaços extras e quebras de linha desnecessárias
    return bodyText.replace(/\s+/g, ' ').trim();
}

// Função para capturar screenshot da página completa e converter para PDF
async function captureFullPageAndConvertToPDF() {
    try {
        // Captura toda a página usando HTML2Canvas
        const canvas = await html2canvas(document.body, {
            allowTaint: true,
            useCORS: true,
            scrollX: 0,
            scrollY: 0,
            width: document.documentElement.scrollWidth,
            height: document.documentElement.scrollHeight,
            scale: 1,
            backgroundColor: '#ffffff'
        });
        
        // Obtém a referência correta do jsPDF
        const jsPDF = getJsPDF();
        
        // Cria o PDF com tamanho personalizado baseado na página
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height]
        });
        
        // Adiciona a imagem capturada em tamanho real
        const imgData = canvas.toDataURL('image/png');
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        
        // Agora vamos adicionar o texto REAL sobre a imagem nas posições exatas
        // Função para mapear posições do texto original para o PDF
        function mapTextPositions() {
            const textElements = [];
            const walker = document.createTreeWalker(
                document.body,
                NodeFilter.SHOW_TEXT,
                null,
                false
            );
            
            let node;
            while (node = walker.nextNode()) {
                if (node.textContent.trim()) {
                    const range = document.createRange();
                    range.selectNodeContents(node);
                    const rect = range.getBoundingClientRect();
                    
                    if (rect.width > 0 && rect.height > 0) {
                        // Ajusta as coordenadas considerando o scroll
                        const adjustedX = rect.left + window.scrollX;
                        const adjustedY = rect.top + window.scrollY;
                        
                        textElements.push({
                            text: node.textContent.trim(),
                            x: adjustedX,
                            y: adjustedY,
                            width: rect.width,
                            height: rect.height
                        });
                    }
                }
            }
            
            return textElements;
        }
        
        // Obtém as posições dos elementos de texto
        const textElements = mapTextPositions();
        
        // Configura o texto para ser invisível mas selecionável
        pdf.setTextColor(0, 0, 0, 0); // Texto transparente
        pdf.setFontSize(12);
        
        // Adiciona cada elemento de texto na posição exata
        for (let element of textElements) {
            // Adiciona o texto na posição real (sem redimensionamento)
            pdf.text(element.text, element.x, element.y);
        }
        
        // Salva o PDF
        pdf.save('captura-pagina-completa-com-texto.pdf');
        
    } catch (error) {
        console.error('Erro ao capturar página:', error);
        alert('Erro ao gerar PDF: ' + error.message);
    }
}

// Função alternativa: PDF com duas páginas (imagem + texto puro)
async function captureFullPageWithTextPage() {
    try {
        // Captura toda a página usando HTML2Canvas
        const canvas = await html2canvas(document.body, {
            allowTaint: true,
            useCORS: true,
            scrollX: 0,
            scrollY: 0,
            width: document.documentElement.scrollWidth,
            height: document.documentElement.scrollHeight,
            scale: 1,
            backgroundColor: '#ffffff'
        });
        
        // Extrai o texto da página
        const pageText = extractTextFromPage();
        
        // Obtém a referência correta do jsPDF
        const jsPDF = getJsPDF();
        
        // Cria o PDF com tamanho A4 padrão
        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4'
        });
        
        // PRIMEIRA PÁGINA: Imagem da página
        const imgData = canvas.toDataURL('image/png');
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        
        // Calcula as dimensões da imagem para caber na página
        const imgAspectRatio = canvas.width / canvas.height;
        const pageAspectRatio = pageWidth / pageHeight;
        
        let imgWidth, imgHeight;
        if (imgAspectRatio > pageAspectRatio) {
            imgWidth = pageWidth - 20;
            imgHeight = imgWidth / imgAspectRatio;
        } else {
            imgHeight = pageHeight - 20;
            imgWidth = imgHeight * imgAspectRatio;
        }
        
        // Centraliza a imagem na primeira página
        const imgX = (pageWidth - imgWidth) / 2;
        const imgY = (pageHeight - imgHeight) / 2;
        
        // Adiciona título na primeira página
        pdf.setFontSize(16);
        pdf.setTextColor(0, 0, 0);
        pdf.text('Captura da Página Web', pageWidth / 2, 15, { align: 'center' });
        
        // Adiciona a imagem
        pdf.addImage(imgData, 'PNG', imgX, imgY + 10, imgWidth, imgHeight);
        
        // SEGUNDA PÁGINA: Texto puro para cópia
        pdf.addPage();
        
        // Título da segunda página
        pdf.setFontSize(16);
        pdf.setTextColor(0, 0, 0);
        pdf.text('Texto Extraído (Copiável)', pageWidth / 2, 15, { align: 'center' });
        
        // Adiciona o texto puro com formatação adequada
        pdf.setFontSize(11);
        pdf.setTextColor(0, 0, 0);
        
        // Divide o texto em linhas que cabem na largura da página
        const maxWidth = pageWidth - 20;
        const lines = [];
        const words = pageText.split(' ');
        let currentLine = '';
        
        for (let word of words) {
            const testLine = currentLine + (currentLine ? ' ' : '') + word;
            const testWidth = pdf.getTextWidth(testLine);
            
            if (testWidth > maxWidth && currentLine) {
                lines.push(currentLine);
                currentLine = word;
            } else {
                currentLine = testLine;
            }
        }
        if (currentLine) {
            lines.push(currentLine);
        }
        
        // Adiciona o texto linha por linha na segunda página
        let yOffset = 30; // Começa abaixo do título
        for (let line of lines) {
            if (yOffset < pageHeight - 20) { // Não ultrapassa a página
                pdf.text(line, 10, yOffset);
                yOffset += 5; // Espaçamento adequado entre linhas
            } else {
                // Se não couber mais texto, adiciona uma nova página
                pdf.addPage();
                pdf.text('Texto Extraído (Continuação)', pageWidth / 2, 15, { align: 'center' });
                yOffset = 30;
                pdf.text(line, 10, yOffset);
                yOffset += 5;
            }
        }
        
        // Salva o PDF
        pdf.save('captura-pagina-completa-duas-paginas.pdf');
        
    } catch (error) {
        console.error('Erro ao capturar página:', error);
        alert('Erro ao gerar PDF: ' + error.message);
    }
}

// Função para adicionar botões de captura
function addCaptureButton() {
    // Verifica se os botões já existem
    if (document.getElementById('captureFullPageBtn')) {
        return;
    }
    
    // Cria container para os botões
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'capture-buttons-container';
    buttonContainer.innerHTML = `
        <button id="captureFullPageBtn" class="capture-btn single-page">
            📄 Uma Página
        </button>
        <button id="captureTextPageBtn" class="capture-btn two-pages">
            📋 Duas Páginas
        </button>
    `;
    
    // Adiciona o container ao início da página
    const firstPage = document.querySelector('.first-page');
    if (firstPage) {
        firstPage.insertBefore(buttonContainer, firstPage.firstChild);
    } else {
        document.body.insertBefore(buttonContainer, document.body.firstChild);
    }
    
    // Adiciona eventos aos botões
    document.getElementById('captureFullPageBtn').addEventListener('click', captureFullPageAndConvertToPDF);
    document.getElementById('captureTextPageBtn').addEventListener('click', captureFullPageWithTextPage);
}

// Adiciona o botão quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    addCaptureButton();
});