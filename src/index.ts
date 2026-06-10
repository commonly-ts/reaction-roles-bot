import "dotenv/config";
import { TriviousClient } from "trivious";

const client = new TriviousClient({
	corePath: "features",
	credentials: {
		clientIdReference: "CLIENT_ID",
		tokenReference: "BOT_TOKEN"
	},
	intents: [],
	commandHashConfig: {
		enabled: true,
		persistentDataPath: "data"
	}
});

(async () => {
	try {
		await client.start();
	} catch (err: any) {
		console.error(err);
	}
})();
