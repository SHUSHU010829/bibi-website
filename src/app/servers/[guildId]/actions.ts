"use server";

import { revalidatePath } from "next/cache";
import { AdminApiError } from "@/lib/admin/fetcher";
import { saveGuildSettings, saveSupportKey, type GuildSettingsInput } from "@/lib/admin/guild-settings";
import { readSession } from "@/lib/donation/session";

export type SaveResult = {
  ok: boolean;
  message: string;
  /** 設定已儲存，但 Discord 的指令選單沒有更新成功，可以再送一次 */
  retry?: boolean;
};

// 權限與內容都由 bot 端即時驗證；這裡只確認登入身分，並且只轉送認得的欄位。
export async function saveSettingsAction(
  guildId: string,
  input: GuildSettingsInput,
): Promise<SaveResult> {
  const session = await readSession();
  if (!session) return { ok: false, message: "登入已過期，請重新登入後再儲存。" };
  if (!/^\d{15,20}$/.test(guildId)) return { ok: false, message: "找不到這個伺服器。" };

  try {
    const { commandsSynced } = await saveGuildSettings(session.id, guildId, {
      modules: input.modules,
      channels: input.channels,
      roles: input.roles,
      commandChannels: input.commandChannels,
    });
    revalidatePath(`/servers/${guildId}`);
    return {
      ok: true,
      message: commandsSynced
        ? "已儲存，馬上生效。"
        : "設定已儲存，但 Discord 的指令選單沒有更新成功，請過幾分鐘按「重新同步」。",
      retry: !commandsSynced,
    };
  } catch (err) {
    if (err instanceof AdminApiError) {
      if (err.status === 400) return { ok: false, message: err.message };
      if (err.status === 403) return { ok: false, message: "你沒有這個伺服器的管理權限。" };
    }
    return { ok: false, message: "目前連不到機器人，設定沒有儲存，請稍後再試。" };
  }
}

/** 金鑰只轉送給 bot 驗證與加密保存，網站不留、也不會再顯示。 */
export async function saveSupportKeyAction(guildId: string, key: string | null): Promise<SaveResult> {
  const session = await readSession();
  if (!session) return { ok: false, message: "登入已過期，請重新登入後再儲存。" };
  if (!/^\d{15,20}$/.test(guildId)) return { ok: false, message: "找不到這個伺服器。" };

  try {
    await saveSupportKey(session.id, guildId, key);
    revalidatePath(`/servers/${guildId}`);
    return {
      ok: true,
      message: key === null ? "已移除金鑰，客服問答停止使用。" : "金鑰可以使用，客服問答已經開始運作。",
    };
  } catch (err) {
    if (err instanceof AdminApiError) {
      if (err.status === 400) return { ok: false, message: err.message };
      if (err.status === 403) return { ok: false, message: "你沒有這個伺服器的管理權限。" };
    }
    return { ok: false, message: "目前連不到機器人，金鑰沒有儲存，請稍後再試。" };
  }
}
