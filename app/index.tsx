import { ScrollView, View, Text, Image } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <ScrollView>
      <View style={{ padding: 20 }}>
        <Image
          source={require("./download.jpg")} 
          style={{ width: "100%", height: 1000 }}
          resizeMode="cover"
        />

        <View style={{ backgroundColor: "#000", padding: 10 }}>
          <Text style={{ color: "#fff", fontFamily: "Times New Roman", fontSize: 20 }}>
            GTA - 6<br></br>
            Grand Theft Auto VI é um futuro jogo eletrônico de ação e aventura desenvolvido pela Rockstar Studios
            e publicado pela Rockstar Games. Será o oitavo título principal da franquia Grand Theft Auto, sendo o 
            sucessor de Grand Theft Auto V e o décimo sexto jogo eletrônico da série.
          </Text>

        </View>
        <Text>
          Clique em ver detalhes para saber mais sobre GTA - 6
        </Text>

        <Link href="../details">
          <Text style={{ color: "blue"}}>Ver detalhes</Text>
        </Link>
      </View>
    </ScrollView>
    
  );
}
