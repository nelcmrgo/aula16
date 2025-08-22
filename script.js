// Aguarda o carregamento completo do DOM antes de executar o script
document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os botões de plano
    const planoCards = document.querySelectorAll('.plano-card');

    // Adiciona um evento de 'click' a cada botão
    planoCards.forEach(card => {
        card.addEventListener('click', () => {
            // Pega o valor do plano a partir do atributo 'data-plano'
            const planoEscolhido = card.getAttribute('data-plano');

            // Redireciona o usuário para a NOVA página de perfis, passando o plano como parâmetro na URL
            window.location.href = `perfis.html?plano=${planoEscolhido}`;
        });
    });
});
