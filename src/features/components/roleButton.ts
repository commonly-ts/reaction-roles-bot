import { createButtonComponent, customId, interactionReply } from "trivious";

const cooldown = new Set<string>();
export default createButtonComponent({
	identifier: "reactionRole-roleButton",
	flags: ["Cached", "EphemeralReply"],
	async execute(client, interaction) {
		if (!interaction.inCachedGuild()) return;
		const roleId = customId.decode(interaction.customId).data;
		if (!roleId) return;

		const { guild, member } = interaction;
		if (cooldown.has(member.id)) {
			await interactionReply({ interaction, flags: this.flags, replyPayload: { content: "Active cooldown, wait at least 5 seconds" } });
			return;
		}

		cooldown.add(member.id);
		setTimeout(() => cooldown.delete(member.id), 5_000);

		const role = await guild.roles.fetch(roleId);
		if (!role) {
			await interactionReply({ interaction, flags: this.flags, replyPayload: { content: `Role no longer exists!` } });
			return;
		}

		const addOrRemove = member.roles.cache.has(roleId) ? "remove" : "add";
		try {
			await member.roles[addOrRemove](roleId);
		} catch (err: unknown) {
			const error = err as Error;
			await interactionReply({ interaction, flags: this.flags, replyPayload: { content: `Failed to ${addOrRemove} role: ${error.message}` } });
			return;
		}
		await interactionReply({ interaction, flags: this.flags, replyPayload: { content: `${addOrRemove === "remove" ? "Removed" : "Added"} role ${role}` } });
	},
});
