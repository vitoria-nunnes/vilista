# Lista de Mercado (Firebase, plano gratuito)

Firebase Hosting + Firestore + Autenticação Anônima. Sem login visível: cada aparelho recebe um ID anônimo automaticamente.

## Publicar
1. Crie um projeto em console.firebase.google.com (plano Spark, gratuito).
2. **Authentication > Método de login > Anônimo**: ative.
3. **Firestore Database**: crie em modo produção.
4. **Configurações do projeto > Seus apps > Web**: registre um app e cole a config em `public/firebase-config.js`.
5. No terminal, nesta pasta:
   ```
   npm i -g firebase-tools
   firebase login
   firebase use --add        # escolha o projeto
   firebase deploy
   ```

## Como funciona a segurança
- Cada lista tem um dono (`ownerUid`) e uma subcoleção `members`.
- Só dono e membros leem ou escrevem itens (regras em `firestore.rules`).
- Convidar = gerar um link com token aleatório de 128 bits (`invites/{token}`). Quem abre o link vira membro; sem o token, as regras negam.
- Remover um colaborador apaga a entrada dele **e troca o token** (links antigos deixam de valer).
- Listas não são enumeráveis: só acessa quem sabe o ID e é membro.

## Limitações conhecidas
- Identidade anônima fica no navegador. Se o dono limpar os dados do site, perde a posse da lista. Evolução futura: vincular a uma conta Google (`linkWithPopup`).
- Recomendado: ativar o App Check (reCAPTCHA) no Console para reduzir abuso, e definir um alerta de orçamento.
- Editar a quantidade de um item existente: apague e adicione de novo (pode ser melhorado).
