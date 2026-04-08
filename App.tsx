import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const phrases = [
	"A sorte favorece a mente preparada.",
	"Grandes jornadas começam com um pequeno passo e muita coragem.",
	"O seu entusiasmo é a chave que abre todas as portas.",
	"Não espere por oportunidades, crie-as.",
	"Sua determinação hoje será o seu sucesso de amanhã.",
	"Alguém está pensando em você com muito carinho neste momento.",
	"Uma surpresa agradável está a caminho de você.",
	"O destino não é uma questão de sorte, mas de escolha.",
	"A sorte sorri para quem sabe rir da vida.",
	"Novos horizontes se abrirão na próxima lua cheia.",
	"A paciência é uma árvore de raiz amarga, mas de frutos doces.",
	"Quem olha para fora sonha, quem olha para dentro acorda.",
	"A simplicidade é o último grau da sofisticação.",
	"Saber quando parar é tão importante quanto saber quando avançar.",
	"O segredo da felicidade é a liberdade, e o da liberdade é a coragem.",
	"Ignore o biscoito anterior. Este sim é o verdadeiro.",
	"Você será recompensado em breve... com outro biscoito.",
	"A resposta que você procura está em outro biscoito.",
	"Sua sorte está carregando... por favor, aguarde.",
	"A vida é curta demais para não comer a sobremesa primeiro.",
];

export default function App() {
	const [img, setImg] = useState(require("./assets/biscoito.png"));
	const [phrase, setPhrase] = useState("");

	const breakCookie = () => {
		const randomNumber = Math.floor(Math.random() * phrases.length);
		setPhrase(`"${phrases[randomNumber]}"`);
		setImg(require("./assets/biscoitoAberto.png"));
	};

	const resetCookie = () => {
		setPhrase("");
		setImg(require("./assets/biscoito.png"));
	};

	return (
		<View style={styles.container}>
			<Image style={styles.image} source={img} />

			<Text style={styles.paragraph}>{phrase}</Text>

			{/* Custom Buttons: */}
			<TouchableOpacity style={styles.button} onPress={breakCookie}>
				<Text style={styles.buttonText}>Abrir Biscoito</Text>
			</TouchableOpacity>

			<TouchableOpacity
				style={[styles.button, { marginTop: 15, borderColor: "#121212" }]}
				onPress={resetCookie}
			>
				<Text style={[styles.buttonText, { color: "#121212" }]}>
					Reiniciar Biscoito
				</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
	},
	image: {
		width: 230,
		height: 230,
	},
	paragraph: {
		margin: 30,
		color: "#dd7b22",
		fontSize: 20,
		fontStyle: "italic",
		textAlign: "center",
	},
	button: {
		borderColor: "#dd7b22",
		width: 230,
		height: 50,
		borderWidth: 2,
		borderRadius: 25,
		display: "flex",
		justifyContent: "center",
		alignItems: "center",
	},
	buttonText: {
		fontSize: 17,
		fontWeight: "bold",
		color: "#dd7b22",
	},
});
