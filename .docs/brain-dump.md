# Projeto: 
Lista de streamers do chess.com

## O que o projeto deve fazer: 
listar todos os streamers do chess.com

## tecnologias
deve ser feito em react sem usar nenhuma biblioteca externa

usar a api do chess.com: https://api.chess.com/pub/streamers

deve ser exebido um card para cada streamer com nome, foto, link da twitch, caso esteja online mostre um circulo vermelho no canto superior.

Os estilos devem ficar um arquivo separado

As chamadas a api devem ficar em um arquivo separado. Para as chamdas use fetch

Crie componentes que possam ser reaproveitados.

Prefira o usa de componentes funcionais, arrow functions.

Exemplo de retorno da api:
````
{
  "streamers": [
    {
      "username": "ChessTV",
      "avatar": "https://images.chesscomfiles.com/uploads/v1/user/12892566.fb3a2474.50x50o.8eedb8fc4b9b.png",
      "twitch_url": "https://twitch.tv/chess",
      "url": "https://www.chess.com/member/ChessTV",
      "is_live": true,
      "is_community_streamer": false,
      "platforms": [
        {
          "type": "twitch",
          "stream_url": "https://twitch.tv/chess",
          "channel_url": "https://twitch.tv/chess",
          "is_live": true,
          "is_main_live_platform": true
        }
      ]
    },
    ....
````