import { ScrollView, View, Text } from "react-native";

export default function Details() {
  return (
    <ScrollView>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
          GTA VI — Detalhes
        </Text>

        <Text style={{ marginBottom: 15 }}>
          A Rockstar confirmou em 2022 que o jogo estava em desenvolvimento. Em setembro, houve um grande vazamento com vídeos do jogo. O anúncio oficial foi em dezembro de 2023, e o lançamento está previsto para 26 de maio de 2026.
          O jogo se passa no estado fictício de Leonida, inspirado na Flórida, incluindo Vice City (versão de Miami). O mundo aberto traz sátiras da cultura americana, redes sociais e memes como o Florida Man.
          Os protagonistas são Jason Duval e Lucia Caminos. Após um assalto fracassado, eles se mudam para Vice City e enfrentam uma conspiração. Há vários personagens secundários, como Cal Hampton, Boobie Ike e Raul Bautista.
          O desenvolvimento começou em 2014. O jogo usará a Rockstar Advanced Game Engine e terá mapa expansivo, com atualizações ao longo do tempo.<br></br>

Desenvolvedora: Rockstar Studios<br></br>
Publicadora: Rockstar Games<br></br>
Distribuidora: Take-Two Interactive<br></br>
Plataformas: PlayStation 5, Xbox Series X/S<br></br>
Lançamento	26 de maio de 2026<br></br>
Gênero:	ação e aventura

        </Text>
      </View>
    </ScrollView>
  );
}
