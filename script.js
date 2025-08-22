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