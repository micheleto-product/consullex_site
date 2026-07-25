document.addEventListener("DOMContentLoaded", () => {
    
    /* =========================================================================
       LÓGICA DA PÁGINA DE BUSCA (DISCOVERY)
       ========================================================================= */
    const containerBusca = document.getElementById('advogadosContainer');

    if (containerBusca) {
        // Banco de Dados Simulado dos Advogados (Seguindo OAB)
        const advogadosBusca = [
            {
                foto: "https://i.pravatar.cc/150?img=68",
                nome: "Dra. Mariana Albuquerque",
                oab: "OAB/SP 234.567",
                especialidade: "Direito Digital e Compliance",
                bio: "Atuo há 8 anos na adequação de empresas à LGPD e estruturação de programas de integridade. Foco em soluções jurídicas preventivas para startups e corporações de tecnologia.",
                tags: ["LGPD", "Contratos TI", "Compliance"],
                preco: "R$ 350",
                tempo: "Sessão 50 min",
                horarios: ["09:00", "10:30", "14:00", "16:00"]
            },
            {
                foto: "https://i.pravatar.cc/150?img=11",
                nome: "Dr. Carlos Mendes",
                oab: "OAB/RJ 112.443",
                especialidade: "Direito do Trabalho Empresarial",
                bio: "Especialista em defesas trabalhistas e auditoria preventiva. Meu objetivo é mitigar riscos operacionais, garantindo que o RH da sua empresa opere com total segurança jurídica.",
                tags: ["Defesa Trabalhista", "Auditoria", "PJ"],
                preco: "R$ 400",
                tempo: "Sessão 60 min",
                horarios: ["11:00", "15:00", "17:30"]
            },
            {
                foto: "https://i.pravatar.cc/150?img=5",
                nome: "Dra. Juliana Meireles",
                oab: "OAB/MG 98.765",
                especialidade: "Direito de Família e Sucessões",
                bio: "Atuação pautada na ética e na mediação de conflitos. Especialista em divórcios, partilha de bens e planejamento sucessório patrimonial.",
                tags: ["Sucessões", "Divórcio", "Mediação"],
                preco: "R$ 250",
                tempo: "Sessão 50 min",
                horarios: ["08:00", "09:30", "13:00"]
            }
        ];

        // Função para renderizar os cartões
        function renderCards() {
            containerBusca.innerHTML = ''; // Limpa o container
            
            advogadosBusca.forEach(adv => {
                // Monta as tags
                const tagsHTML = adv.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
                
                // Monta os horários do calendário
                const slotsHTML = adv.horarios.map(hora => `<button class="slot-btn">${hora}</button>`).join('');

                const cardHTML = `
                    <div class="adv-card">
                        <!-- Info do Advogado -->
                        <div class="adv-info">
                            <div class="adv-header">
                                <img src="${adv.foto}" alt="${adv.nome}" class="adv-photo">
                                <div>
                                    <h3 class="adv-name">${adv.nome}</h3>
                                    <span class="adv-oab">${adv.especialidade} • ${adv.oab}</span>
                                </div>
                            </div>
                            <div class="adv-tags">${tagsHTML}</div>
                            <p class="adv-bio">${adv.bio}</p>
                            <div class="adv-footer">
                                <span style="color: var(--text-muted); font-weight: normal;">${adv.tempo}</span>
                                <span style="color: #16a34a;">${adv.preco}</span>
                            </div>
                        </div>

                        <!-- Calendário / Agenda -->
                        <div class="adv-calendar">
                            <div style="margin-bottom: 10px; font-weight: 600; color: var(--primary-dark);">Agenda disponível</div>
                            <div class="cal-days">
                                <div class="cal-day active">Seg<span>24 Jul</span></div>
                                <div class="cal-day">Ter<span>25 Jul</span></div>
                                <div class="cal-day">Qua<span>26 Jul</span></div>
                            </div>
                            <div class="cal-slots">
                                ${slotsHTML}
                            </div>
                        </div>
                    </div>
                `;
                containerBusca.innerHTML += cardHTML;
            });
        }

        renderCards(); // Executa ao carregar a página

        // Lógica dos Botões de Visualização (Grid vs Lista)
        const btnViewList = document.getElementById('btnViewList');
        const btnViewGrid = document.getElementById('btnViewGrid');

        btnViewList.addEventListener('click', () => {
            containerBusca.classList.remove('view-grid');
            containerBusca.classList.add('view-list');
            btnViewList.classList.add('active');
            btnViewGrid.classList.remove('active');
        });

        btnViewGrid.addEventListener('click', () => {
            containerBusca.classList.remove('view-list');
            containerBusca.classList.add('view-grid');
            btnViewGrid.classList.add('active');
            btnViewList.classList.remove('active');
        });

        // Lógica da Aba Lateral (Mais Filtros)
        const btnOpenFilters = document.getElementById('btnOpenFilters');
        const btnCloseFilters = document.getElementById('btnCloseFilters');
        const sidebarFilters = document.getElementById('sidebarFilters');

        btnOpenFilters.addEventListener('click', () => {
            sidebarFilters.classList.add('active');
        });

        btnCloseFilters.addEventListener('click', () => {
            sidebarFilters.classList.remove('active');
        });

        // Fechar aba clicando fora dela
        sidebarFilters.addEventListener('click', (e) => {
            if (e.target === sidebarFilters) {
                sidebarFilters.classList.remove('active');
            }
        });
    }
});