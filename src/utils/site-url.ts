/**
 * 生成兼容子目录部署的站内链接。
 * base 由 astro.config.mjs 中的 base（可用环境变量 SHANHAI_BASE 覆盖）决定，
 * 构建时会自动带入 import.meta.env.BASE_URL。
 */
export function href(path = "/"): string {
	const base = import.meta.env.BASE_URL || "/";
	const normalizedBase = base.endsWith("/") ? base : `${base}/`;

	if (/^(https?:|mailto:|tel:|#)/.test(path)) {
		return path;
	}

	return `${normalizedBase}${path.replace(/^\/+/, "")}`;
}
