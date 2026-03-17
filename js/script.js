// Array de contatos original
        let contatos = [
            { nome: "Maxwell Wright", telefone: "(0191) 719 6495", email: "Curabitur.egestas.nunc@nonummyac.co.uk" }, 
            { nome: "Raja Villarreal", telefone: "0866 398 2895", email: "posuere.vulputate@sed.com" }, 
            { nome: "Helen Richards", telefone: "0800 1111", email: "libero@convallis.edu" }
        ];

        // Adicionando o novo contato
        contatos.push({
            nome: "Maisie Haley",
            telefone: "0913 531 3030",
            email: "risus.Quisque@urna.ca"
        });

        // Formatador para o topo
        function formatarContato(contato) {
            return contato.nome + " / " + contato.telefone + " / " + contato.email;
        }

        // Preenchendo o destaque
        document.getElementById('primeiro-contato').innerText = formatarContato(contatos[0]);
        document.getElementById('ultimo-contato').innerText = formatarContato(contatos[contatos.length - 1]);

        // Preenchendo a lista completa com visual melhorado
        const ulListaContatos = document.getElementById('lista-contatos');

        contatos.forEach(function(contato) {
            let li = document.createElement('li');
            li.innerHTML = `
                <div class="nome">${contato.nome}</div>
                <div class="info">
                    <span>📞 ${contato.telefone}</span> 
                    <span>✉️ ${contato.email}</span>
                </div>
            `;
            ulListaContatos.appendChild(li);
        });