document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================================
       1. LÓGICA DE DEPOIMENTOS (Testimonials Slider)
       ========================================================================= */
    
    // Banco de dados simulado dos depoimentos
    const testimonials = [
        {
            text: "“Em um momento de crescimento e necessidade de escalar com segurança, a Consullex é uma prova real de como mitigamos riscos rapidamente.<br><br>Nossos líderes utilizam para embasar decisões contratuais, enquanto o RH possui suporte total para questões trabalhistas. O cuidado com a empresa e a barra alta são aspectos da nossa cultura, e a Consullex nos ajuda a manter ambos.”",
            author: "Daniel Kobata",
            role: "Diretor de Operações"
        },
        {
            text: "“A plataforma transformou a maneira como lidamos com adequação à LGPD. Conseguimos reduzir nosso tempo de resposta jurídica em 70%, garantindo que a operação nunca pare por burocracias desnecessárias ou medo de passivos.”",
            author: "Mariana Albuquerque",
            role: "Head de Compliance"
        },
        {
            text: "“Ter uma equipe de especialistas disponível 24h mudou o jogo para nós. Evitamos problemas trabalhistas complexos apenas nos primeiros meses de uso, o retorno sobre o investimento (ROI) é inquestionável para qualquer diretoria.”",
            author: "Carlos Mendes",
            role: "CEO & Fundador"
        }
    ];

    let currentIndex = 0;
    
    // Mapeando os elementos do DOM
    const avatars = document.querySelectorAll('.avatar-circle');
    const testText = document.querySelector('.test-content p');
    const testAuthor = document.querySelector('.test-author strong');
    const testRole = document.querySelector('.test-author span');
    const arrows = document.querySelectorAll('.test-arrows button');

    // Função para atualizar a interface com o novo depoimento
    function updateTestimonial(index) {
        // Remove a classe 'active' de todas as fotos
        avatars.forEach(avatar => avatar.classList.remove('active'));
        // Adiciona a classe 'active' na foto selecionada
        avatars[index].classList.add('active');

        // Efeito de fade suave no texto
        testText.style.opacity = 0;
        setTimeout(() => {
            testText.innerHTML = testimonials[index].text;
            testAuthor.textContent = testimonials[index].author;
            testRole.textContent = testimonials[index].role;
            testText.style.opacity = 1;
        }, 200); // 200ms para sincronizar com a transição visual
    }

    // Configurando as setas do carrossel (↑ e ↓)
    if (arrows.length >= 2) {
        // Seta para cima (Anterior)
        arrows[0].addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
            updateTestimonial(currentIndex);
        });
        
        // Seta para baixo (Próximo)
        arrows[1].addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % testimonials.length;
            updateTestimonial(currentIndex);
        });
    }

    // Permitir clique direto na foto (Avatar)
    avatars.forEach((avatar, index) => {
        avatar.addEventListener('click', () => {
            currentIndex = index;
            updateTestimonial(currentIndex);
        });
    });

    // Adicionando transição CSS via JS para o fade do texto
    testText.style.transition = "opacity 0.3s ease-in-out";


    /* =========================================================================
       2. LÓGICA DO FORMULÁRIO DE CAPTURA (Lead Progress)
       ========================================================================= */
       
    const form = document.querySelector('.lead-form-box form');
    
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede a página de recarregar
            
            const input = form.querySelector('input');
            const btn = form.querySelector('button');
            const progressFill = form.querySelector('.p-fill');
            const stepNum = form.querySelector('.step-num');
            const label = form.querySelector('label');

            // Transição do Passo 1 para o Passo 2
            if (input.value && stepNum.textContent === '1/4') {
                
                // Feedback visual de carregamento
                btn.textContent = "Validando...";
                btn.style.opacity = "0.7";
                btn.style.pointerEvents = "none"; // Evita duplo clique

                // Simula requisição (UX)
                setTimeout(() => {
                    // Muda os dados do input para a próxima pergunta
                    input.value = '';
                    label.textContent = "Qual o nome da sua empresa?*";
                    input.placeholder = "Ex: Consullex Corp";
                    input.type = "text";

                    // Atualiza a barra de progresso
                    progressFill.style.width = "50%";
                    stepNum.textContent = "2/4";
                    
                    // Restaura o botão
                    btn.textContent = "Próximo";
                    btn.style.opacity = "1";
                    btn.style.pointerEvents = "auto";
                }, 800);
                
            // Transição final simulada (Para fechar o funil visualmente)
            } else if (input.value && stepNum.textContent === '2/4') {
                btn.textContent = "Enviando...";
                btn.style.opacity = "0.7";
                btn.style.pointerEvents = "none";

                setTimeout(() => {
                    form.innerHTML = `
                        <div style="text-align: center; padding: 20px 0;">
                            <h3 style="color: var(--primary-main); font-size: 1.8rem; margin-bottom: 10px;">Tudo certo! 🛡️</h3>
                            <p style="color: var(--text-muted);">Nossa equipe de especialistas recebeu seus dados e entrará em contato em breve.</p>
                        </div>
                    `;
                }, 1000);
            }
        });
    }
});

/* =========================================================================
       3. LÓGICA DO MODAL DE LOGIN
       ========================================================================= */
       
    const loginBtn = document.querySelector('.btn-login');
    const loginModal = document.getElementById('loginModal');
    const closeModal = document.getElementById('closeModal');

    // Se os elementos existirem na página (evita erros em outras páginas)
    if (loginBtn && loginModal && closeModal) {
        
        // Abrir Modal
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Impede o link de pular para o topo da página
            loginModal.classList.add('active');
        });

        // Fechar pelo botão X
        closeModal.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });

        // Fechar ao clicar fora do quadro branco (no fundo escuro)
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });

        // Fechar apertando a tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && loginModal.classList.contains('active')) {
                loginModal.classList.remove('active');
            }
        });
    }