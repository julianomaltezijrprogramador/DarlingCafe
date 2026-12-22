# Darling Café — 2026.12.22.82

Jogo de gerenciamento de cafeteria para navegador e instalação como PWA (Android/iPhone).

<!-- NOVIDADES -->
## Novidades

### 2026.12.22.82 (22/12): Seu café mais protegido

- Corrigido: abrir o jogo em outro aparelho podia trazer de volta um café mais antigo
- Agora vale sempre o café mais adiantado, e o outro fica guardado como cópia
- Se este aparelho tiver uma cópia mais adiantada do seu café, o jogo oferece para recuperar

### 2026.12.22.81 (22/12): Botão de Amigos na tela

- Amigos saiu do Menu e ganhou um botão próprio, logo acima do Inventário
- O botão avisa quando tem presente, pedido de amizade ou prêmio, e mostra quantos amigos estão online
- O Ranking continua no Menu

### 2026.12.22.80 (22/12): Ajude os seus amigos

- Na visita, toque em Ajudar no café e faça 5 tarefas: limpar mesas, regar plantas, varrer e mais
- Você ganha moedas e XP, e o seu amigo também recebe um agradecimento
- Meta da semana com amigos: cada ajuda e cada presente enchem a barra de todos, com 3 moedores de prêmio
- Dá para ajudar cada amigo uma vez por dia, até 5 amigos

### 2026.12.22.79 (22/12): Moedores de café e um aparelho por vez

- Os prêmios agora vêm em moedores de café: gire a manivela 4 vezes, e cada volta pode melhorar o que sai da gaveta
- Quem já tinha prêmios guardados continua com todos, agora como moedores
- Moto e entregador redesenhados: ele sobe na moto, dá a partida e sai para entregar
- Papai Noel, trenó e renas novos. Os presentes caem em lugares livres e ficam mais tempo no chão
- Abriu o jogo em outro aparelho? O anterior salva e sai, e o café mais atual abre no novo
- O jogo fica parado enquanto você lê as novidades

### 2026.12.22.78 (22/12): Café e cenários de cara nova

- Mesas e cadeiras redesenhadas, com um conjunto que combina para cada modelo
- Pisos, paredes e janelas novos. A vista da janela mostra o cenário do seu café
- Os 5 cenários foram refeitos: campo, floresta, praia, montanha nevada e cidade, de dia e de noite
- Tocou no crítico? Ele passa na frente de todos os pedidos
- Placa de ampliar maior e sempre legível, até de noite
- Esta tela de Novidades, em Configurações

### 2026.12.22.77 (22/12): Personagens novos e cozinha equilibrada

- Jogador, clientes e equipe redesenhados. Quem anda para o fundo aparece de costas
- 6 cortes de cabelo novos
- Limite de fogões, fornos e geladeiras por nível, e 1 bancada para cada receita. Quem passou do limite recebeu as moedas de volta
- Botão de recusar entrega em vermelho

### 2026.12.22.76 (22/12): Começo mais claro e mais equilíbrio

- Tutorial com prêmio: 500 moedas e um moedor de bronze para quem faz até o final
- Pular tutorial disponível desde o primeiro passo
- Toque na placa do café para ver suas estrelas
- Melhorias liberadas por nível, com preços novos
- Balcões de venda novos, com limite por nível
- Entregas com prazo de 2 minutos
- Veja quando cada amigo jogou pela última vez

### 2026.12.21.73 (21/12): Comidas e aparelhos com arte nova

- Pratos redesenhados
- Fogões, fornos e geladeiras mudam de visual a cada nível
- Nível 6 nos aparelhos industriais, com modo turbo
- Equipe separada em ativos no salão e bônus passivo

### 2026.12.21.71 (21/12): Amigos online

- Veja quais amigos estão jogando agora
- Visite um café com o seu personagem e o seu pet e sente para tomar café com o amigo
- Moedores respondem mais rápido ao toque

### 2026.12.21.70 (21/12): Modo Leve

- Opção para celulares mais simples: menos efeitos e jogo mais fluido

### 2026.12.21.69 (21/12): Moto e atendimento

- Moto e entregador novos, com vaga fixa e poste de luz
- Clientes especiais têm uma mesa só para eles

### 2026.12.21.68 (21/12): Decorar e visitas

- Menu Decorar com fachada, paredes, pisos, janelas e cenários
- Óculos Turn Down para você e para o pet

### 2026.12.21.66 (21/12): Pets

- Pets com amizade, nome e roupas
- Cada roupa do personagem dá um bônus
- Arte nova de todos os pets

### 2026.12.21.65 (21/12): Ranking e horário de pico

- Ranking da semana, geral e entre amigos
- Aviso quando começa o horário de pico
- Amigos aparecem para visitar o seu café

### 2026.12.21.60 (21/12): Milionário de helicóptero

- Um milionário pousa perto do café e gasta alto
- Estrelas do café mais difíceis e com prêmios melhores

### 2026.12.21.52 (21/12): Moedor da vovó e moedas voando

- Moedor da vovó cheio a cada 15 minutos: 4 voltas para abrir a gaveta
- Moedas voam até o contador quando você recebe

### 2026.12.21.44 (21/12): Convide amigos

- Convite pelo WhatsApp, bônus de amizade e prêmios para os dois
- Tutorial com o dedinho mostrando cada passo

### 2026.12.21.41 (21/12): Conta e convidado

- Jogue como convidado ou crie uma conta com e-mail
- Convidado também aparece no ranking
<!-- /NOVIDADES -->

## Otimização de imagens — 2026.12.21.40

- Telas de carregamento: imagens originais PNG 1254×1254 substituídas por WebP 384×384 com boa nitidez para o tamanho exibido.
- Moedor de café: GIF animado convertido para WebP animado (8 quadros, 120 ms cada).
- Logotipo convertido para WebP com transparência e boa qualidade.
- Texturas de mesas convertidas para WebP sem perda **quando menores**; `mesas.js` atualizado para carregar o formato certo.
- Referências no `index.html`, `sw.js` e scripts atualizadas. Cache do PWA incrementado para a versão nova.
- Mantidos em PNG os ícones para instalação de PWA/Android/iOS; não foi alterada a chave do progresso local ou a conexão Supabase.

**Para aproveitar a redução também no repositório:** ao enviar o ZIP para o GitHub, exclua os arquivos antigos que foram substituídos (se o GitHub não os apagar automaticamente): `loading-*.png`, `loading-grinder.gif`, `darling-logo.png` e `mesa*.png`. Os novos `.webp` já estão incluídos. **Não apague** `icon-192.png`, `icon-512.png`, `maskable-512.png` ou `apple-touch-icon.png`.

## Base visual (2026.12.21)

- Identidade visual Darling Café aplicada à interface interna: barra de navegação, HUD, botões, inventário, Cardápio, Jornada, Loja, melhorias, coleção/álbum, modais, tutorial e notificações.
- Cores unificadas: creme, café, rosa, caramelo e verde-sálvia. Ações positivas em verde, ações de venda em vermelho, colocação em azul.
- Tela de entrada com logotipo ilustrado recortado, sem bordas nem textos de referência.
- Estrutura visual da cafeteria atualizada com revestimento padrão mais acolhedor, tapete de entrada, filetes do piso, plantas pendentes, flores e luminárias sobre as paredes; bandeirinhas harmonizadas com a marca.
- As novas peças da arquitetura são **decorativas** e não ocupam células; móveis comprados e posições escolhidas permanecem iguais.
- Atualização do manifesto PWA e cache offline para incluir os novos arquivos.

## Arquivos novos

- `darling-theme.css`: sistema de cores e aparência de menus, botões, HUD, Jornada, inventário e demais janelas.
- `darling-decor.js`: desenho dos novos detalhes de parede, piso e iluminação, sem alterar a lógica de jogo.

## Publicar

1. Extraia este ZIP e envie **todos os arquivos da raiz** para a raiz do repositório GitHub (mesma pasta do `index.html`). Substitua os existentes.
2. Faça o commit e aguarde a publicação pela Vercel.
3. Abra o jogo novamente. Se ainda vir a aparência antiga, feche completamente o aplicativo/PWA e abra de novo; o navegador pode estar mostrando uma instância antiga do service worker.

## Testar localmente

Com Python instalado, nesta pasta:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador. Evite abrir o arquivo HTML diretamente por `file://` ao testar o cache do PWA.

## Preservação do progresso

O identificador de salvamento `cafe-cantinho-v1` foi mantido. **Não exclua os dados do site, não mude o domínio sem planejar migração e não altere essa chave**: usuários do mesmo domínio/navegador continuarão com seus cafés, níveis, objetos, baús e inventário. Alterações de estilo não reiniciam o jogo.

## Conta online (Supabase) — novo na 2026.12.21.13

Arquivos novos: `nuvem.js`, `nuvem.css` e `supabase.sql`. O botão 👥 na coluna da esquerda abre **Amigos e ranking**.

- Login com e-mail e senha na tela (aceita também um nome simples), sem confirmação por e-mail. Usuário sem @ vira internamente usuario@jogador.darlingcafe.app. As senhas ficam no Supabase Auth, nunca nas tabelas do jogo.
- O café é salvo na nuvem a cada minuto e ao fechar o jogo. Em outro aparelho, basta entrar com o mesmo e-mail.
- Ranking dos 50 melhores cafés por nível, com botão para visitar.
- Amigos por código, visita ao café deles e presente de 100 moedas por amigo, uma vez por dia.
- Sem internet ou sem conta, o jogo funciona como antes, salvando só no aparelho.

Configuração (uma vez):
1. No Supabase, abra SQL Editor, cole o conteúdo de `supabase.sql` e clique em Run.
2. Em Authentication > Email Templates > Magic Link, troque o texto para incluir o código: `Seu código do Darling Café: {{ .Token }}`.
3. Em `nuvem.js`, a linha `NUVEM_KEY` precisa da chave pública (anon / publishable). Nunca use a chave service_role / secret no jogo.

## Verificação

Verificados: sintaxe dos JavaScript, manifesto JSON, nomes dos arquivos usados no HTML, integridade do ZIP e interações básicas (abertura, salão, inventário e Cardápio) em prévia móvel 360/390px via Chromium. É importante validar o comportamento do PWA publicado no Android e no iPhone.

## Interface nova — 2026.12.21.14

Arquivos novos: `interface.js` e `interface.css`.
- Barra de baixo na paleta da marca (creme, café, rosa e sálvia), com ícones ilustrados e nome embaixo; o botão da aba aberta fica destacado.
- Coluna da direita com botões redondos: Missões, Presente, Conquistas e Menu.
- O Menu (três barrinhas coloridas) abre uma aba com Amigos, Ranking, Jornada, Arrumar e Ajustes.

## King's Café — 2026.12.21.16

Café modelo aberto a todos: o botão 👑 Visitar, na tela Amigos e ranking, funciona até sem login. No banco, o perfil com `destaque = true` é o café modelo.

## Atualização automática — 2026.12.21.35

- `version.json` diz qual é a versão publicada. O jogo confere a cada 90 segundos e sempre que volta para a tela; se mudou, salva e recarrega sozinho (espera você sair do modo edição, de uma visita ou de um campo de texto).
- Os arquivos no `index.html` levam `?v=versão`, então o navegador sempre baixa os novos.
- `vercel.json` pede para o navegador sempre conferir os arquivos com o servidor.
- Toda versão nova entra primeiro no topo de `novidades.js`: a tela Novidades do jogo e a lista deste README saem de lá.
- Toda versão nova precisa trocar o número em: `jogo.js` (APP_VER), `sw.js` (CACHE), `version.json` e os `?v=` do `index.html`.

### Correção 2026.12.21.40
- Moedas agora são arredondadas para unidades inteiras e formatadas com separador de milhar no HUD.
- Salvos locais antigos e sincronização com o Supabase normalizam resíduos decimais do saldo.
- Nenhuma chave de save, conta, inventário ou outra mecânica foi alterada.
