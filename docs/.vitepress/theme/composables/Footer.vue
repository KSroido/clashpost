<script setup>
import { REPO_URL } from "@cfg/mirror.config.mts";
</script>

<template>
    <div id="cp-footer">
        Copyright © 2018-2027 部落冲突 中文wiki（原部落驿站）<br>
        <a href="/p/260">用户须知</a> | <a :href="REPO_URL" target="_blank" rel="noopener noreferrer">项目仓库</a> | <a href="/faq">常见问题解答</a><br>
        本网站与 Supercell 没有任何关联，Supercell 对此不提供任何赞助或具体许可，也不对此承担任何责任。若要查看更多信息，请参阅
        <a href="https://supercell.com/en/fan-content-policy/cn/" target="_blank" rel="nofollow">Supercell 玩家内容条款</a>。
    </div>
</template>

<style lang="scss">
#cp-footer {
    font-size: 0.875rem;
    text-align: center;
    margin: 1.5rem auto;
}
</style>