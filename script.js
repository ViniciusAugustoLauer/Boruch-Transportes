// Função básica de rastreamento
function rastrearEncomenda() {
    const codigo = document.getElementById('codigo-rastreio').value;
    if(codigo) {
        alert('Sua carga está em trânsito. Em breve atualizaremos com mais informações.');
        // Aqui você integraria com sua API de rastreamento real
    }
}

// Adicionar evento ao formulário
document.addEventListener('DOMContentLoaded', function() {
    const formRastreio = document.getElementById('form-rastreio');
    if(formRastreio) {
        formRastreio.addEventListener('submit', function(e) {
            e.preventDefault();
            rastrearEncomenda();
        });
    }
});