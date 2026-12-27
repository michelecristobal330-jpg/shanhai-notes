import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "山海手记",
	subtitle: "在山海之间，记录日常。",
	lang: "zh_CN",
	themeColor: {
		hue: 148,
		fixed: true,
	},
	banner: {
		enable: false,
		src: "",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{
			src: "/favicon.svg",
			sizes: "any",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		{
			name: "作品",
			url: "/#works",
		},
		{
			name: "手记",
			url: "/#journal",
		},
		{
			name: "关于",
			url: "/#about",
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "",
	name: "阿屿",
	bio: "画一点画，写一点字。把海边的潮汐、山里的雾和路上遇见的人，慢慢收进这本手记里。",
	links: [],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// Note: Some styles (such as background color) are being overridden, see the astro.config.mjs file.
	// Please select a dark theme, as this blog theme currently only supports dark background color
	theme: "github-dark",
};
