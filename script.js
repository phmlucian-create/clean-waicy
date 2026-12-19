const dadosContatos = {
    telefone: "5554981377106",
    instagram: "https://www.instgram.com/cleanwaicy.estofados?jplx=WMl2cGZuenaA2bWoxdQ=="
};

function criarLinkWhatsApp (mensagem) {
    const mensagemCodificada = encodeURIComponent(mensagem);
    const url = `https://wa.me/${dadosContatos.telefone}?text=${mensagemCodificada}`;
    return url;
}

const linksWhatsApp = document.querySelectorAll(".link-whatsapp");
linksWhatsApp.forEach(function(link){
    const mensagem = link.dataset.mensagem;

    if(mensagem) {
        link.href = criarLinkWhatsApp(mensagem);
    } else {
        link.href = criarLinkWhatsApp("Olá! Gostaria de mais informações sobre os serviços")
    }
});

const linkInstagram = document.querySelectorAll("#linkInstagram");

if (linkInstagram) {
    linkInstagram.href = dadosContatos.instagram;
}

;