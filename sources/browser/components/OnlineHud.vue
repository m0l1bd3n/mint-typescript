<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { subscribeToOnline } from '@/lib/bridge';

const online = ref<number>();
let unsubscribe: (() => void) | undefined;

onMounted(() => {
    unsubscribe = subscribeToOnline((count) => {
        online.value = count;
    });
});

onUnmounted(() => unsubscribe?.());
</script>

<template>
    <aside class="online-hud" role="status" aria-label="Игроки на сервере">
        <span class="indicator" aria-hidden="true"></span>
        Онлайн <strong>{{ online ?? '—' }}</strong>
    </aside>
</template>

<style scoped>
.online-hud {
    position: absolute;
    inset: 20px 20px auto auto;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 6px;
    background: rgb(18 22 28 / 88%);
    color: #f0f3f6;
    font:
        14px/1.4 system-ui,
        sans-serif;
    font-variant-numeric: tabular-nums;
}

.indicator {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #75e3a4;
}
</style>
