import { ChannelType, LabelBuilder, ModalBuilder, TextInputStyle } from "discord.js";
import { ComponentContext, customId } from "trivious";

export default {
	setupModal() {
		return new ModalBuilder()
			.setTitle("Setup Reaction Roles")
			.setCustomId(customId.encode({
				context: ComponentContext.Modal,
				identifier: "reactionRoles-setup"
			}))
			.setLabelComponents(
				new LabelBuilder().setLabel("Channel").setDescription("Where to send the reaction roles message")
					.setChannelSelectMenuComponent((input) => input
						.setCustomId("channel")
						.setChannelTypes(ChannelType.GuildText)
						.setMaxValues(1)
						.setRequired(true)
					),
				new LabelBuilder().setLabel("Roles to Pick From").setDescription("What roles can be picked?")
					.setRoleSelectMenuComponent((input) => input
						.setCustomId("roles")
						.setMaxValues(25)
						.setRequired(true)
					),
				new LabelBuilder().setLabel("Description").setDescription("Description of the embed")
					.setTextInputComponent((input) => input
						.setCustomId("description")
						.setStyle(TextInputStyle.Paragraph)
						.setMaxLength(1000)
						.setRequired(true)
					)
			)
	}
} as const;
