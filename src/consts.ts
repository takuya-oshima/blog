// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Takuya Oshima Blog';
export const SITE_DESCRIPTION = '大島卓也の個人のブログです。日常で感じたり思ったことを発信します。たぶん。';

export const AUTHOR_NAME = 'Takuya Oshima';

/** Google Tag Manager container ID (shared with the portfolio site). Loaded only in production builds. */
export const GTM_ID = 'GTM-WGVV3GJ';
export const PORTFOLIO_URL = 'https://takuya-oshima.com/ja/';

export const SOCIAL_LINKS = [
	{ label: 'Portfolio', icon: 'portfolio', href: PORTFOLIO_URL },
	{ label: 'GitHub', icon: 'github', href: 'https://github.com/takuya-oshima' },
	{ label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/takuya_oshima/' },
	{ label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/takuya.oshima.52/' },
] as const;
