import config from "@config";
import buttonBuilders from "@feature/builders/buttons.js";
import { arrayDiff, chunkArray, mapToArray } from "@trivious/utility";
import { ChannelType, Role } from "discord.js";
import { createActionRow, createEmbed, createModalComponent, interactionReply } from "trivious";

function validateRole(role: Role) {
	return !role.permissions.toArray().some((permission) => config.restrictedRolePermissions.has(permission));
}

export default createModalComponent({
	identifier: "reactionRoles-setup",
	flags: ["EphemeralReply", "Cached"],
	async execute(client, interaction) {
		if (!interaction.inCachedGuild()) return;
		const { fields } = interaction;
		const description = fields.getTextInputValue("description");
		const channel = fields.getSelectedChannels("channel", true, [ChannelType.GuildText]).first();

		const rawRoles = fields.getSelectedRoles("roles", true);
		const roles = rawRoles.filter((role) => validateRole(role)).reverse();
		const roleArrays = chunkArray(mapToArray(roles), 5);
		const [_, removedRoles] = arrayDiff(mapToArray(rawRoles), mapToArray(roles));

		if (!channel) {
			await interactionReply({ interaction, replyPayload: { content: `Given channel ${channel} does not exist!` } });
			return;
		}

		const actionRows = roleArrays.map((roles) => {
			const buttons = roles.map((role) => buttonBuilders.roleButton(role.name, role.id));
			return createActionRow(...buttons);
		});

		await channel.send({
			embeds: [createEmbed({ description })],
			components: [...actionRows]
		});

		let content = `Setup reaction roles in ${channel}!`;
		if (removedRoles.length > 0) {
			content += `\n-# ${removedRoles.length} ${removedRoles.length === 1 ? "role was" : "roles were"} removed due to having restricted permissions, e.g. Administrator`;
		}

		await interactionReply({ interaction, flags: this.flags, replyPayload: { content } });
	},
});
