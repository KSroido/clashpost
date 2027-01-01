<script setup>
import { computed, ref } from "vue";
import Callout from "@/components/Callout.vue";
import { generateToast } from "@/components/dialog/Toast.vue";
import { REPO_URL } from "@cfg/mirror.config.mts";

const props = defineProps({
    link: {
        type: String,
        required: true
    }
});

const isApkDownloading = computed(() => props.link === "/apk");

// “加入书签”按钮：现代浏览器已不允许网页直接添加书签（window.external.AddFavorite 只剩旧 IE / 旧内核可用），
// 所以点击后只提示用户按浏览器的快捷键添加书签
const bookmarkHint = ref("");
let bookmarkHintTimer = null;

function addBookmark() {
    // 旧版 IE / 部分旧内核浏览器仍支持直接加书签
    try {
        if (window.external && typeof window.external.AddFavorite === "function") {
            window.external.AddFavorite(window.location.origin + "/", "部落驿站");
            return;
        }
    } catch (e) {
        // 忽略，走下面的快捷键提示
    }

    const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent || "");
    bookmarkHint.value = isMac ? "请按 ⌘ + D 添加书签" : "请按 Ctrl + D 添加书签";
    generateToast(`请按 ${isMac ? "⌘ + D" : "Ctrl + D"} 将本站加入书签`, {
        position: "top",
        type: "info",
        showDuration: 5000
    });
    clearTimeout(bookmarkHintTimer);
    bookmarkHintTimer = setTimeout(() => {
        bookmarkHint.value = "";
    }, 5000);
}
</script>

<template>
    <Callout type="info" class="cp-callout-global-mark" v-if="!isApkDownloading">
        本站内容采用
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">
            CC BY-NC-SA 4.0
        </a>
        协议授权（非商业性使用、相同方式共享），站点源码仓库为
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer">
            {{ REPO_URL }}
        </a>。为防走失，
        <button type="button" class="btn-primary cp-bookmark-btn" title="点击加入书签" @click="addBookmark">
            <span class="cp-bookmark-label" :class="{ 'is-hidden': bookmarkHint !== '' }" aria-hidden="false">点击加入书签</span>
            <span class="cp-bookmark-label" :class="{ 'is-hidden': bookmarkHint === '' }" aria-hidden="true">{{ bookmarkHint }}</span>
        </button>
    </Callout>
</template>

<style>
    .cp-callout-global-mark {
        margin: 1rem 0 -0.5rem 0;
    }

    .cp-callout-global-mark .cp-bookmark-btn {
        display: inline-flex;
        align-items: center;
        min-height: 0;
        margin: 0 0.125rem;
        padding: 0.125rem 0.625rem;
        font-size: 0.875rem;
        line-height: 1.5;
        border-radius: 0.375rem;
        vertical-align: baseline;
    }

    .cp-callout-global-mark .cp-bookmark-btn .cp-bookmark-label.is-hidden {
        display: none;
    }
</style>
