import type MarkdownIt from "markdown-it";
import { ASSET_HOST, ASSET_TOKEN, SITE_HOST, SITE_TOKEN, REPO_URL, REPO_TOKEN } from "./mirror.config.mts";

/**
 * markdown-it 插件：把页面内容里的占位符替换为 mirror.config.mts 中配置的地址。
 *
 * 支持：
 *   `@assets` → ASSET_HOST（资源域名，如 https://static.coc.ksroido.art）
 *   `@site`   → SITE_HOST  （本站域名）
 *   `@repo`   → REPO_URL   （本仓库地址）
 *
 * 在 markdown 解析（inline/tokenize）之前对整个页面的源码做一次纯文本替换，
 * 因此无论是 ![](…) 、<img src="…"> 还是 <a href="…"> 里的写法都会生效。
 */
export function assetHostPlugin(md: MarkdownIt) {
    md.core.ruler.before("normalize", "cp-mirror-placeholders", (state) => {
        let src = state.src;
        if (src.includes(ASSET_TOKEN)) {
            src = src.replaceAll(ASSET_TOKEN, ASSET_HOST);
        }
        if (src.includes(SITE_TOKEN)) {
            src = src.replaceAll(SITE_TOKEN, SITE_HOST);
        }
        if (src.includes(REPO_TOKEN)) {
            src = src.replaceAll(REPO_TOKEN, REPO_URL);
        }
        state.src = src;
    });
}
