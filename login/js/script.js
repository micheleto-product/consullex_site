// SIMULAÇÃO DE LOGIN
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulação de carregamento no botão
        const btn = loginForm.querySelector('button');
        btn.textContent = "Autenticando...";
        btn.style.opacity = "0.8";

        setTimeout(() => {
            window.location.href = 'roots/busca.html'; // Redireciona conforme solicitado
        }, 800);
    });
}

// GESTÃO DE ADVOGADOS (Renderização na Página de Busca)
const advogados = [
    { nome: "Dr. João Silva", especialidade: "Direito Civil", bio: "Focado em mediação ética e resolução assertiva de conflitos patrimoniais." },
    { nome: "Dra. Maria Souza", especialidade: "Direito do Trabalho", bio: "Atendimento transparente com foco na mitigação de passivos trabalhistas." },
    { nome: "Dr. Carlos Mendes", especialidade: "Compliance e LGPD", bio: "Especialista em adequação de empresas à nova lei de proteção de dados." }
];

const container = document.getElementById('advogadosList');
if (container) {
    advogados.forEach(adv => {
        container.innerHTML += `
            <div class="card">
                <h3>${adv.nome}</h3>
                <p><strong>${adv.especialidade}</strong></p>
                <p>${adv.bio}</p>
                <button onclick="alert('Agendamento solicitado com ${adv.nome}')">Agendar Reunião</button>
            </div>
        `;
    });
}