export type Work = {
	slug: string;
	no: string;
	cnNo: string;
	title: string;
	enTitle: string;
	year: string;
	medium: string;
	place: string;
	size: string;
	tagline: string;
	summary: string;
	paragraphs: string[];
	journalSlug: string;
};

export const works: Work[] = [
	{
		slug: "deng-chao-de-ren",
		no: "01",
		cnNo: "壹",
		title: "等潮的人",
		enTitle: "Waiting for the Tide",
		year: "2026",
		medium: "数字手绘 · 纸纹肌理",
		place: "福建 · 平潭",
		size: "系列《山海三帖》之一",
		tagline: "潮水退去之前，先学会和风坐在一起。",
		summary:
			"傍晚六点的北港，礁石还是热的。一个人站在岸边，等潮线一寸寸退远，也等远处的灯塔先亮起来。",
		paragraphs: [
			"这幅画起于一通没有接通的电话。那天我一个人去平潭，原本约好的朋友临时有事，我便索性在环岛路旁坐下，看潮水一点点往后退。风很大，吹得速写本哗哗响，我只好把纸按在膝盖上，画下眼前那块被浪磨圆的礁石。",
			"画里的人穿着橘红色的外套，是我后来添上去的。原本的画面太安静了，像一张风景明信片；有了这个人，海才有了观看它的眼睛。远处的小灯塔只占了几笔，却是整幅画的重心——只要那一点灯亮着，夜就不算真正来。",
			"配色上用了大面积的暖橘和灰绿，都是黄昏时海边最常见的两种颜色。浪花没有画得很白，而是留了一些纸的底色，想让画面看起来像刚落下最后一笔，还带着一点潮气。",
		],
		journalSlug: "pingtan-dengta",
	},
	{
		slug: "shan-zhong-yi-ri",
		no: "02",
		cnNo: "贰",
		title: "山中一日",
		enTitle: "A Day in the Mountains",
		year: "2026",
		medium: "数字手绘 · 水彩叠色",
		place: "浙江 · 莫干山",
		size: "系列《山海三帖》之二",
		tagline: "雾把山藏起来一半，剩下的路要自己走。",
		summary:
			"从庾村往上走，竹林先是密的，后来就只剩下雾。等云散开，才看见山原来一直站在那里。",
		paragraphs: [
			"上山那天下着小雨，石阶是深绿色的，鞋底踩上去几乎没有声音。我原本只想走到半山腰的凉亭就回头，结果雾越走越淡，竹林背后露出一截屋檐，便又多走了半个小时。",
			"我习惯把山画成一层一层的颜色：最远的用灰绿，近一点的用石青，最近的那棵树几乎是墨黑的。这不是写实，更像记忆里的样子——人离开一个地方之后，留下来的往往不是细节，而是它的层次。",
			"画里的小屋、石径和提灯的人都是虚构的。真实的那天没有灯，也没有人走在前面；但我想把那种“再走一段就会看见什么”的感觉留下来，于是给山里添了一盏橘色的小灯。",
		],
		journalSlug: "moganshan-wuhou",
	},
	{
		slug: "yu-huo-wan-shi",
		no: "03",
		cnNo: "叁",
		title: "渔火晚市",
		enTitle: "Harbor Night Market",
		year: "2026",
		medium: "数字手绘 · 颗粒噪点",
		place: "浙江 · 舟山沈家门",
		size: "系列《山海三帖》之三",
		tagline: "船归港的时候，灯比星星先亮。",
		summary:
			"沈家门的夜来得很快。排档的蒸汽、归港的渔船和岸边的灯，一起把整片海面煮得暖烘烘的。",
		paragraphs: [
			"在沈家门的那晚，我沿着渔港走了很久。白天出海的小船陆陆续续回来，桅杆上的灯一盏接一盏亮起，橘色的倒影被波浪拉成长长短短的光斑。我站在桥上看了很久，直到手里的相机都凉了。",
			"这幅画想画出声音。所以水面没有处理干净，而是加了许多细碎的横线和颗粒噪点，像锅里将开未开的水。排档的招牌只写了几个色块，不写具体字眼——想让每个看过的人，都能把它认成自己记忆中某个傍晚的码头。",
			"画完最后给整幅画罩了一层薄薄的暖色。海不总是蓝色的，至少那一晚，它是墨绿色的，带着一点鱼汤和柴火的香气。",
		],
		journalSlug: "shenjiamen-yepaidang",
	},
];

export type JournalMeta = {
	slug: string;
	no: string;
	category: string;
	place: string;
	artSlug: string;
};

export const journalMeta: JournalMeta[] = [
	{
		slug: "pingtan-dengta",
		no: "01",
		category: "海边",
		place: "福建 · 平潭",
		artSlug: "deng-chao-de-ren",
	},
	{
		slug: "moganshan-wuhou",
		no: "02",
		category: "山中",
		place: "浙江 · 莫干山",
		artSlug: "shan-zhong-yi-ri",
	},
	{
		slug: "shenjiamen-yepaidang",
		no: "03",
		category: "港口",
		place: "浙江 · 舟山",
		artSlug: "yu-huo-wan-shi",
	},
];

export function getWork(slug: string): Work | undefined {
	return works.find((work) => work.slug === slug);
}

export function getWorkByJournal(journalSlug: string): Work | undefined {
	return works.find((work) => work.journalSlug === journalSlug);
}

export function getJournalMeta(slug: string): JournalMeta | undefined {
	return journalMeta.find((item) => item.slug === slug);
}

export function formatCnDate(date: Date): string {
	const y = date.getUTCFullYear();
	const m = `${date.getUTCMonth() + 1}`.padStart(2, "0");
	const d = `${date.getUTCDate()}`.padStart(2, "0");
	return `${y}.${m}.${d}`;
}

export function formatCnDateLong(date: Date): string {
	return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
}
