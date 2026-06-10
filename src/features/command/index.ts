import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';
import { createSlashCommand } from "trivious";

export default createSlashCommand({
	active: true,
	data: new SlashCommandBuilder().setName("reaction-roles").setDescription("Reaction role utilities"),
	permissions: { permissionFlags: [PermissionFlagsBits.ManageGuild] }
});
