/**
 * 镜像站配置
 *
 * 这个文件是整个站点所有“对外绝对地址”的唯一来源。
 * 搭建 / 迁移镜像站时，只需要改这里，然后重新构建即可，无需改动任何页面内容。
 *
 * ASSET_HOST
 *   图片、视频、安装包、附件等静态资源所在域名（原站为 https://static.clashpost.com）。
 *   页面上形如 @assets/p/1001/xxx.jpg 的占位符、以及组件里的 /p/... 相对路径都会拼接这个域名。
 *
 * SITE_HOST  本站对外域名
 *   用于页面文案里展示本站地址（markdown 里写 `@site`）、以及下方的 canonical / sitemap / robots。
 *
 * CANONICAL_HOST  canonical / sitemap / robots.txt 里声明的域名
 *   默认与 SITE_HOST 一致；如果想“把 SEO 权重让给上游原站”，把它改成上游域名即可。
 *
 * REPO_URL  本仓库地址
 *   用于页脚、页面提示条、FAQ 里的项目仓库链接（markdown 里写 `@repo`）。
 *
 * ASSET_TOKEN / SITE_TOKEN / REPO_TOKEN
 *   markdown 内容中代表上述地址的占位符，由 docs/.vitepress/markdown.mts 在构建时替换。
 *   写内容时统一用占位符，不要直接写域名／仓库地址。
 */
export const ASSET_HOST = "https://static.coc.ksroido.art";
export const SITE_HOST = "https://coc.ksroido.art";
export const CANONICAL_HOST = SITE_HOST;
export const REPO_URL = "https://github.com/KSroido/clashpost";
export const ASSET_TOKEN = "@assets";
export const SITE_TOKEN = "@site";
export const REPO_TOKEN = "@repo";

/**
 * robots.txt 里用于代表 CANONICAL_HOST 的占位符，构建结束时替换为实际域名
 * （docs/public/robots.txt 写的是 `@canonical/sitemap.xml`）。
 */
export const CANONICAL_TOKEN = "@canonical";
