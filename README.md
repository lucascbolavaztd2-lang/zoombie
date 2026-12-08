# Noite dos Zumbis — Multiplayer

## Executar no Windows
Instale Node.js LTS. Extraia o ZIP da branch, abra o terminal na pasta e execute `npm install`, `npm run check` e `npm start`. Abra http://localhost:3000. Não abra o HTML diretamente.

## Convidar amigos
Na mesma rede, use http://IP-LOCAL:3000 no navegador antes de copiar o convite. Para redes diferentes, use hospedagem Node.js com suporte a WebSocket e HTTPS ou um túnel HTTPS de confiança apontado para a porta 3000. Abra o endereço público antes de copiar o convite. Não compartilhe localhost. A sala tem até três conexões; o código funciona como segredo de convite, não como autenticação. O servidor retransmite presença; a simulação permanece sob autoridade do jogador host, não do servidor. Não exponha para jogadores desconhecidos.

## Testes manuais (pendentes)
- Três navegadores entram na mesma sala; quarto é recusado.
- Caminhar, correr, saltar, agachar, dirigir, entrar como passageiro e morrer; conferir visão remota.
- Desconectar e reconectar; verificar continuidade de partida e migração do host (identidade pode mudar).
- F8: comparar FPS e draw calls por 30 minutos na mesma cena; meta 60 FPS, mínimo desejado 30.
- Conferir inventário, armas, zumbis, construções e demais funcionalidades existentes.

## Limitações
Não há servidor de simulação autoritativo, persistência de partida, autenticação ou proteção completa contra trapaças. Three.js e fontes ainda dependem de CDN. Nenhum teste de execução foi confirmado nesta entrega. A branch main permanece intacta; para reverter, use a versão main.
