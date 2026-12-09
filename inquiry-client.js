// Both the full brief and the landing forms submit to the same Worker.
export const inquiryEndpoint = "https://weieryang-inquiries.tangkelian.workers.dev/inquiries";
export const turnstileSiteKey = "0x4AAAAAAEzYccCqGEUTAOhH";
export const turnstileScriptId = "weieryang-turnstile-script";
export const turnstileScriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const extensions = ["pdf", "jpg", "jpeg", "png", "webp", "dwg"];
export const attachmentAccept = extensions.map(extension => "." + extension).join(",");
const megabyte = 1024 * 1024;

export function attachmentError(files) {
  if (files.length > 5) return "Choose up to 5 files.";
  let total = 0;
  for (const file of files) {
    const extension = file.name.split(".").pop().toLowerCase();
    if (!file.name.includes(".") || !extensions.includes(extension)) {
      return "Choose a PDF, JPG, JPEG, PNG, WEBP or DWG file.";
    }
    if (file.size > 10 * megabyte) return "Each file must be 10 MB or smaller.";
    total += file.size;
  }
  return total > 15 * megabyte ? "The files together must be 15 MB or smaller." : "";
}

export async function sendConfirmedInquiry(endpoint, formData, { fetcher = fetch, timeoutMs = 120000 } = {}) {
  const controller = new AbortController();
  let timer;
  async function send() {
    const response = await fetcher(endpoint, {
      method: "POST", body: formData, headers: { Accept: "application/json" }, signal: controller.signal,
    });
    const data = await response.json();
    if (!response.ok || !/^WY-\d{8}-[A-F0-9]{8}$/.test(data?.reference || "") || data?.notifications?.email !== true) {
      throw new Error("Inquiry delivery was not confirmed");
    }
    return data;
  }
  try {
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error("Inquiry delivery timed out"));
      }, timeoutMs);
    });
    return await Promise.race([send(), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
