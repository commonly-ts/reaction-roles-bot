import modalBuilders from "@feature/builders/modals.js";
import { SlashCommandSubcommandBuilder } from "discord.js";
import { createSlashSubcommand } from "trivious";

export default createSlashSubcommand({
	active: true,
	data: new SlashCommandSubcommandBuilder().setName("setup").setDescription("Setup reaction roles in a channel"),
	flags: ["ExpectModal"],
	async execute(client, interaction) {
		await interaction.showModal(modalBuilders.setupModal());
	}
});
