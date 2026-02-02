$(document).ready(function () {

    $('#form-tarefa').on('submit', function (event) {
        event.preventDefault();

        const texto = $('#nome-tarefa').val().trim();
        if (texto === '') return;

        const li = $('<li></li>').text(texto);

        $('#lista-tarefas').append(li);
        $('#nome-tarefa').val('');
    });

    $('#lista-tarefas').on('click', 'li', function () {
        $(this).toggleClass('concluida');
    });

});
