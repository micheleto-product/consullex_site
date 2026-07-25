// Lógica para o Accordion de Metodologia
function toggleAccordion(element) {
    // Alterna a classe ativa
    element.classList.toggle("active");
    
    // Troca o ícone de + para -
    const icon = element.querySelector('.icon-plus');
    if (element.classList.contains("active")) {
        icon.textContent = "−";
    } else {
        icon.textContent = "+";
    }

    // Pega o painel de conteúdo logo após o botão clicado
    const panel = element.nextElementSibling;
    
    // Efeito de expansão suave
    if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
    } else {
        // Define max-height baseado no conteúdo real
        panel.style.maxHeight = panel.scrollHeight + "px";
    }
}

// Interação visual simples do Form de Lead
function submitForm(event) {
    event.preventDefault(); // Impede o recarregamento da página
    
    const email = document.getElementById('email').value;
    const btn = event.target.querySelector('button');
    const progress = document.querySelector('.progress');
    const step = document.querySelector('.step-text');
    
    if(email) {
        // Simula avanço de etapa no formulário B2B
        btn.textContent = "Carregando...";
        btn.style.opacity = "0.8";
        
        setTimeout(() => {
            document.getElementById('email').value = '';
            document.getElementById('email').placeholder = 'Qual o nome da empresa?';
            document.querySelector('label[for="email"]').textContent = 'Nome da Empresa*';
            
            progress.style.width = "50%";
            step.textContent = "2/4";
            btn.textContent = "Próximo";
            btn.style.opacity = "1";
        }, 800);
    }
}