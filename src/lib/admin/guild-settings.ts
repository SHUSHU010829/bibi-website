import "server-only";
import { adminFetch } from "./fetcher";

export type ManagedGuild = {
  id: string;
  name: string;
  icon: string | null;
  memberCount: number;
  home: boolean;
  /** 這個伺服器有沒有開放使用機器人 */
  served: boolean;
};

export type ChannelOption = {
  id: string;
  name: string;
  category: string | null;
  type: "text" | "voice";
  /** 機器人在這個頻道缺少的權限 */
  missing: string[];
};

export type GuildSettings = {
  guild: { id: string; name: string; icon: string | null };
  updatedAt: string | null;
  /** 上次儲存後指令選單沒有更新成功 */
  needsSync: boolean;
  modules: {
    key: string;
    emoji: string;
    name: string;
    description: string;
    requires: string[];
    enabled: boolean;
  }[];
  channels: {
    key: string;
    module: string | null;
    name: string;
    description: string;
    type: "text" | "voice";
    private: boolean;
    defaultLabel: string;
    offLabel: string | null;
    /** 沒有欄位＝使用預設；null＝不使用 */
    value?: string | null;
  }[];
  roles: {
    key: string;
    module: string;
    name: string;
    description: string;
    hasDefault: boolean;
    value?: string | null;
  }[];
  commandChannels: { key: string; module: string | null; name: string; value: string[] }[];
  maxCommandChannels: number;
  /** 客服用的 Claude 金鑰；主伺服器不用填，是 null。available＝機器人目前能不能保存金鑰 */
  supportKey?: { hint: string | null; available: boolean } | null;
  options: { channels: ChannelOption[]; roles: { id: string; name: string }[] };
};

export type GuildSettingsInput = {
  modules: Record<string, boolean>;
  channels: Record<string, string | null>;
  roles: Record<string, string | null>;
  commandChannels: Record<string, string[]>;
};

export function listManagedGuilds(userId: string) {
  return adminFetch<{ inviteUrl: string | null; guilds: ManagedGuild[] }>(
    "/api/v1/guild-settings/guilds",
    userId,
  );
}

export function getGuildSettings(userId: string, guildId: string) {
  return adminFetch<GuildSettings>("/api/v1/guild-settings", userId, { guildId });
}

export function saveGuildSettings(userId: string, guildId: string, body: GuildSettingsInput) {
  return adminFetch<{ commandsSynced: boolean }>("/api/v1/guild-settings", userId, {
    method: "PUT",
    guildId,
    body,
  });
}

export function saveSupportKey(userId: string, guildId: string, key: string | null) {
  return adminFetch<{ hint: string | null }>("/api/v1/guild-settings/support-key", userId, {
    method: "PUT",
    guildId,
    body: { key },
  });
}
