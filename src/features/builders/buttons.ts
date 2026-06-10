import { ButtonBuilder, ButtonStyle } from "discord.js";
import { ComponentContext, customId } from "trivious";

export default {
	roleButton(label: string, roleId: string) {
		return new ButtonBuilder().setLabel(label).setStyle(ButtonStyle.Primary)
			.setCustomId(customId.encode({
				context: ComponentContext.Button,
				identifier: "reactionRole-roleButton",
				data: roleId
			}));
	}
} as const;
