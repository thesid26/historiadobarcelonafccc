function abrirwhatsApp() {

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    let texto =
        "Olá! Meu nome é " + nome +
        ". " + mensagem;

    let numero = "5581989665225"; // coloque seu número

    let link =
        `https://wa.me/5581989665225?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank");
}