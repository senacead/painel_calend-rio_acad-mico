// dados.js - Calendário Acadêmico Oficial Completo SENAC EAD 2026
var academicEvents = [
    // --- JANEIRO / FEVEREIRO ---
    { title: "Período de Rematrícula - Ingressantes de Agosto", dateStart: "2026-01-12", dateEnd: "2026-01-31", type: "academic" },
    { title: "Início das Aulas - Todas as Turmas (Ingressantes e Veteranos)", dateStart: "2026-02-02", dateEnd: "2026-02-02", type: "academic" },
    { title: "Período para solicitação de Aproveitamento de Estudos/Competências - Turmas de Fevereiro", dateStart: "2026-02-02", dateEnd: "2026-02-27", type: "academic" },
    { title: "Período de Solicitação de Alteração de Polo - Turmas de Fevereiro", dateStart: "2026-02-02", dateEnd: "2026-02-12", type: "academic" },
    { title: "Preenchimento do formulário de acessibilidade - Turmas de Fevereiro", dateStart: "2026-02-13", dateEnd: "2026-02-24", type: "academic" },
    { title: "Agendamento das avaliações presenciais", dateStart: "2026-02-23", dateEnd: "2026-03-04", type: "exam" },

    // --- MARÇO (Fim do 1º Trimestre Letivo) ---
    { title: "Entrega de Atividades | Produção Textual Individual PTI - Todas as Turmas", dateStart: "2026-03-02", dateEnd: "2026-03-02", type: "delivery" },
    { title: "Entrega de Atividades | 2ª Etapa Projeto Integrador - Turmas Outubro", dateStart: "2026-03-09", dateEnd: "2026-03-09", type: "delivery" },
    { title: "Prazo limite para Conclusão da Ambientação Ingressantes", dateStart: "2026-03-09", dateEnd: "2026-03-09", type: "academic" },
    { title: "Entrega de Atividades | Produção Textual Individual PTI - LIBRAS Turmas de Outubro", dateStart: "2026-03-13", dateEnd: "2026-03-13", type: "delivery" },
    { title: "Janela de Avaliação Presencial Regular", dateStart: "2026-03-14", dateEnd: "2026-03-21", type: "exam" },
    { title: "Entrega de Atividades | Quiz - Todas as Turmas", dateStart: "2026-03-23", dateEnd: "2026-03-23", type: "delivery" },
    { title: "1ª Etapa do Projeto Integrador - Turmas Fevereiro", dateStart: "2026-03-23", dateEnd: "2026-03-23", type: "delivery" },
    { title: "Prova de Amparo Legal (Consultar Manual do Aluno)", dateStart: "2026-03-25", dateEnd: "2026-03-25", type: "exam" },
    { title: "Provas de Recuperação", dateStart: "2026-03-28", dateEnd: "2026-03-30", type: "exam" },
    { title: "Término do Trimestre Letivo", dateStart: "2026-03-30", dateEnd: "2026-03-30", type: "academic" },

    // --- ABRIL (Início do 2º Trimestre Letivo) ---
    { title: "Divulgação oficial das notas do trimestre anterior", dateStart: "2026-04-02", dateEnd: "2026-04-02", type: "academic" },
    { title: "Período de Pedido de Revisão de Notas - Todas as Turmas", dateStart: "2026-04-02", dateEnd: "2026-04-07", type: "academic" },
    { title: "Início das aulas 2º trimestre - Turmas de Fevereiro", dateStart: "2026-04-06", dateEnd: "2026-04-06", type: "academic" },
    { title: "Período de Solicitação de Alteração de Polo - Turmas de Abril", dateStart: "2026-04-06", dateEnd: "2026-04-16", type: "academic" },
    { title: "Período de rematrícula - Turmas Outubro", dateStart: "2026-04-09", dateEnd: "2026-04-13", type: "academic" },
    { title: "Período para Solicitação de Aproveitamento de Estudos e Competências - Turmas de Abril", dateStart: "2026-04-09", dateEnd: "2026-04-30", type: "academic" },
    { title: "Início das Aulas - Turmas de Abril (Ingressantes e Veteranos)", dateStart: "2026-04-15", dateEnd: "2026-04-15", type: "academic" },
    { title: "Preenchimento do formulário de acessibilidade - Turmas de Abril", dateStart: "2026-04-20", dateEnd: "2026-05-03", type: "academic" },

    // --- MAIO / JUNHO ---
    { title: "Agendamento das avaliações presenciais", dateStart: "2026-05-04", dateEnd: "2026-05-15", type: "exam" },
    { title: "Entrega de Atividades | Produção Textual Individual PTI - Todas as Turmas", dateStart: "2026-05-11", dateEnd: "2026-05-11", type: "delivery" },
    { title: "Entrega de Atividades | Produção Textual Individual PTI LIBRAS - Turmas de Fevereiro", dateStart: "2026-05-11", dateEnd: "2026-05-11", type: "delivery" },
    { title: "Prazo limite para Conclusão da Ambientação - Ingressantes", dateStart: "2026-05-18", dateEnd: "2026-05-18", type: "academic" },
    { title: "Entrega de Atividades | 2ª Etapa Projeto Integrador - Turmas de Fevereiro", dateStart: "2026-05-18", dateEnd: "2026-05-18", type: "delivery" },
    { title: "Janela de Avaliação Presencial Regular", dateStart: "2026-05-23", dateEnd: "2026-05-30", type: "exam" },
    { title: "Entrega de Atividades | 1ª Etapa Projeto Integrador - Turmas de Abril", dateStart: "2026-06-01", dateEnd: "2026-06-01", type: "delivery" },
    { title: "Entrega de Atividades | Quiz - Todas as Turmas", dateStart: "2026-06-01", dateEnd: "2026-06-01", type: "delivery" },
    { title: "Prova de Amparo Legal (Consultar Manual do Aluno)", dateStart: "2026-06-02", dateEnd: "2026-06-02", type: "exam" },
    { title: "Provas de Recuperação", dateStart: "2026-06-06", dateEnd: "2026-06-08", type: "exam" },
    { title: "Término do Trimestre Letivo", dateStart: "2026-06-12", dateEnd: "2026-06-12", type: "academic" },
    { title: "Divulgação oficial das notas", dateStart: "2026-06-13", dateEnd: "2026-06-13", type: "academic" },
    { title: "Período de Pedido de Revisão de Notas - Todas as Turmas", dateStart: "2026-06-13", dateEnd: "2026-06-19", type: "academic" },
    { title: "Período de Férias dos Docentes", dateStart: "2026-06-29", dateEnd: "2026-07-28", type: "academic" },

    // --- JULHO / AGOSTO (Início do 2º Semestre) ---
    { title: "Período de Rematrícula - Ingressantes de Fevereiro", dateStart: "2026-07-13", dateEnd: "2026-07-31", type: "academic" },
    { title: "Início das Aulas - Turmas de Agosto (Ingressantes e Veteranos)", dateStart: "2026-08-03", dateEnd: "2026-08-03", type: "academic" },
    { title: "Período para solicitação de Aproveitamento de Estudos e Competências - Turmas de Agosto", dateStart: "2026-08-03", dateEnd: "2026-08-31", type: "academic" },
    { title: "Período de Solicitação de Alteração de Polo", dateStart: "2026-08-03", dateEnd: "2026-08-16", type: "academic" },
    { title: "Preenchimento do formulário de acessibilidade", dateStart: "2026-08-12", dateEnd: "2026-08-22", type: "academic" },
    { title: "Agendamento das avaliações presenciais", dateStart: "2026-08-19", dateEnd: "2026-08-30", type: "exam" },
    { title: "Entrega de Atividades | Produção Textual Individual PTI - LIBRAS - Turmas de Abril", dateStart: "2026-08-31", dateEnd: "2026-08-31", type: "delivery" },
    { title: "Entrega de Atividades | Produção Textual Individual PTI - Todas as turmas", dateStart: "2026-08-31", dateEnd: "2026-08-31", type: "delivery" },

    // --- SETEMBRO ---
    { title: "Entrega de Atividades | 2ª Etapa Projeto Integrador - Turmas de Abril", dateStart: "2026-09-08", dateEnd: "2026-09-08", type: "delivery" },
    { title: "Janela de Avaliação Presencial Regular", dateStart: "2026-09-12", dateEnd: "2026-09-19", type: "exam" },
    { title: "Prazo limite para Conclusão da Ambientação Ingressantes de Agosto", dateStart: "2026-09-14", dateEnd: "2026-09-14", type: "academic" },
    { title: "1ª Etapa do Projeto Integrador (Turmas de Agosto)", dateStart: "2026-09-21", dateEnd: "2026-09-21", type: "delivery" },
    { title: "Entrega de Atividades | Quiz - Todas as turmas", dateStart: "2026-09-22", dateEnd: "2026-09-22", type: "delivery" },
    { title: "Prova de Amparo Legal (Consultar Manual do Aluno)", dateStart: "2026-09-23", dateEnd: "2026-09-23", type: "exam" },
    { title: "Provas de Recuperação", dateStart: "2026-09-26", dateEnd: "2026-09-28", type: "exam" },
    { title: "Término do Trimestre Letivo", dateStart: "2026-09-28", dateEnd: "2026-09-28", type: "academic" },

    // --- OUTUBRO ---
    { title: "Divulgação oficial das notas do trimestre anterior", dateStart: "2026-10-02", dateEnd: "2026-10-02", type: "academic" },
    { title: "Período de Pedido de Revisão de Notas - Todas as turmas", dateStart: "2026-10-02", dateEnd: "2026-10-26", type: "academic" },
    { title: "Início das aulas 2º trimestre - Turmas de Agosto", dateStart: "2026-10-05", dateEnd: "2026-10-05", type: "academic" },
    { title: "Período de Solicitação de Alteração de Polo", dateStart: "2026-10-05", dateEnd: "2026-10-15", type: "academic" },
    { title: "Período de rematrícula - Turmas de Abril", dateStart: "2026-10-08", dateEnd: "2026-10-13", type: "academic" },
    { title: "Período para Solicitação de Aproveitamento de Estudos e Competências - Turmas de Outubro", dateStart: "2026-10-08", dateEnd: "2026-10-30", type: "academic" },
    { title: "Início das Aulas - Turmas de Outubro - Ingressantes e Veteranos", dateStart: "2026-10-14", dateEnd: "2026-10-14", type: "academic" },
    { title: "Agendamento das avaliações presenciais", dateStart: "2026-10-28", dateEnd: "2026-11-09", type: "exam" },
    { title: "Preenchimento do formulário de acessibilidade", dateStart: "2026-10-28", dateEnd: "2026-11-08", type: "academic" },

    // --- NOVEMBRO / DEZEMBRO ---
    { title: "Entrega de Atividades | Produção Textual Individual PTI - Todas as turmas", dateStart: "2026-11-09", dateEnd: "2026-11-09", type: "delivery" },
    { title: "Entrega de Atividades | Produção Textual Individual - PTI LIBRAS Turmas de Agosto", dateStart: "2026-11-09", dateEnd: "2026-11-09", type: "delivery" },
    { title: "Prazo limite para Conclusão da Ambientação - Ingressantes de Outubro", dateStart: "2026-11-16", dateEnd: "2026-11-16", type: "academic" },
    { title: "Entrega de Atividades | 2ª Etapa Projeto Integrador - Turmas de Agosto", dateStart: "2026-11-23", dateEnd: "2026-11-23", type: "delivery" },
    { title: "Janela de Avaliação Presencial Regular", dateStart: "2026-11-28", dateEnd: "2026-12-05", type: "exam" },
    { title: "Entrega de Atividades | 1ª Etapa Projeto Integrador - Turmas de Outubro", dateStart: "2026-12-07", dateEnd: "2026-12-07", type: "delivery" },
    { title: "Entrega de Atividades | Quiz - Todas as Turmas", dateStart: "2026-12-08", dateEnd: "2026-12-08", type: "delivery" },
    { title: "Prova de Amparo Legal (Consultar Manual do Aluno)", dateStart: "2026-12-09", dateEnd: "2026-12-09", type: "exam" },
    { title: "Provas de Recuperação", dateStart: "2026-12-12", dateEnd: "2026-12-14", type: "exam" },
    { title: "Período para Revisão de Nota - Todas as turmas", dateStart: "2026-12-14", dateEnd: "2026-12-15", type: "academic" },
    { title: "Término do Trimestre Letivo", dateStart: "2026-12-14", dateEnd: "2026-12-14", type: "academic" },
    { title: "Divulgação oficial e final das notas", dateStart: "2026-12-18", dateEnd: "2026-12-18", type: "academic" }
];

console.log("dados.js sincronizado com sucesso. Total de eventos:", academicEvents.length);