<script setup>
import { computed } from "vue";
import Callout from "@/components/Callout.vue";
import { REPO_URL } from "@cfg/mirror.config.mts";

const props = defineProps({
    link: {
        type: String,
        required: true
    }
});

const isApkDownloading = computed(() => props.link === "/apk");
</script>

<template>
    <Callout type="info" class="cp-callout-global-mark" v-if="!isApkDownloading">
        除“安装包下载”版块外，网站已不再维护。如想查看游戏数据，请前往
        <a href="https://clashofclans.fandom.com/wiki/Clash_of_Clans_Wiki" target="_blank" rel="nofollow noreferrer">
            Clash of Clans Wiki (英文)
        </a>。本站内容采用
        <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans" target="_blank" rel="noopener noreferrer">
            CC BY-NC-SA 4.0
        </a>
        协议授权（非商业性使用、相同方式共享），站点源码仓库为
        <a :href="REPO_URL" target="_blank" rel="noopener noreferrer">
            {{ REPO_URL }}
        </a>。
    </Callout>
</template>

<style>
    .cp-callout-global-mark {
        margin: 1rem 0 -0.5rem 0;
    }
</style>
