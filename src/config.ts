import { PermissionsString } from "discord.js";

export default {
	restrictedRolePermissions: new Set<PermissionsString>(["Administrator", "ManageGuild", "ManageRoles", "ManageChannels"]),
} as const;
