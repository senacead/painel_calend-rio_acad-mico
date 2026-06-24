function renderCalendar() {
    const container = document.getElementById('calendar-container');
    container.innerHTML = ''; 

    // Obtém a data de hoje do sistema e zera as horas para o cálculo de dias ser exato
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Contadores para as caixas de métricas do topo do Dashboard
    let totalPrazos = academicEvents.length;
    let totalUrgentes = 0;
    let totalConcluidos = 0;

    // 1. Organização Cronológica estrita baseada na DATA DE INÍCIO (dateStart)
    academicEvents.sort((a, b) => new Date(a.dateStart + "T00:00:00") - new Date(b.dateStart + "T00:00:00"));

    // 2. Renderização dos cards na ordem correta do Grid
    academicEvents.forEach(event => {
        // Força o fuso horário local na conversão das strings ISO do dados.js
        const startDate = new Date(event.dateStart + "T00:00:00");
        const endDate = new Date(event.dateEnd + "T00:00:00");
        
        // Calcula a diferença de dias em relação ao início e ao fim do evento
        const diffToStart = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
        const diffToEnd = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));

        const startFormatted = startDate.toLocaleDateString('pt-BR');
        const endFormatted = endDate.toLocaleDateString('pt-BR');

        // Formatação do texto de exibição (Data Única ou Período)
        const periodText = (event.dateStart === event.dateEnd) 
            ? `Prazo: ${startFormatted}` 
            : `Período: de ${startFormatted} até ${endFormatted}`;

        const card = document.createElement('div');
        card.classList.add('event-card');
        card.setAttribute('data-type', event.type);

        let badgeHTML = '';

        // --- REGRA DE NEGÓCIO DA SINALIZAÇÃO DOS 10 DIAS ---
        if (diffToEnd < 0) {
            // 1. Se a data de término já passou completamente
            card.classList.add('expired');
            badgeHTML = '<span class="badge expired-badge">Finalizado</span>';
            totalConcluidos++;
        } 
        else if (diffToEnd >= 0 && diffToEnd <= 10) {
            // 2. SE FALTAM 10 DIAS OU MENOS PARA ACABAR (Independente se o período já começou ou vai começar)
            card.classList.add('warning');
            totalUrgentes++;
            
            const pluralDias = diffToEnd === 1 ? "dia" : "dias";
            const textoAlerta = diffToEnd === 0 ? "Vence HOJE!" : `Vence em ${diffToEnd} ${pluralDias}!`;
            badgeHTML = `<span class="badge warning-badge">${textoAlerta}</span>`;
        } 
        else {
            // 3. Se o prazo final está a mais de 10 dias de distância
            badgeHTML = `<span class="badge" style="background:#e3f2fd; color:#0b3c5d;">Em breve</span>`;
        }

        // Montagem da estrutura visual do card
        card.innerHTML = `
            <div class="event-info">
                <h3>${event.title}</h3>
                <p class="event-date">${periodText}</p>
            </div>
            <div>
                ${badgeHTML}
            </div>
        `;

        container.appendChild(card);
    });

    // 3. Atualiza dinamicamente os valores numéricos no cabeçalho do Dashboard
    if(document.getElementById('count-total')) document.getElementById('count-total').innerText = totalPrazos;
    if(document.getElementById('count-urgent')) document.getElementById('count-urgent').innerText = totalUrgentes;
    if(document.getElementById('count-done')) document.getElementById('count-done').innerText = totalConcluidos;
}

// Inicializa o calendário assim que o navegador terminar de ler o HTML
document.addEventListener('DOMContentLoaded', renderCalendar);