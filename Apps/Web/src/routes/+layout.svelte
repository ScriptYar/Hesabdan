<script lang="ts">
  import { setContext } from 'svelte';
  import '../app.css';

  let { children, data } = $props();

  setContext('hesabdan:systemUrl', data.systemUrl);
</script>

{#if !data.systemUrl}
  <div class="system-url-warning" role="alert">
    <strong>اتصال به سرور تنظیم نشده است.</strong>
    <span>برای فعال‌شدن ارتباط با بک‌اند، متغیر محیطی <code>systemurl</code> را در تنظیمات Environment Variables سی‌پنل وارد کنید.</span>
  </div>
{/if}

{@render children()}

<style>
  .system-url-warning {
    position: relative;
    z-index: 100;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px 12px;
    padding: 11px 18px;
    background: #fff4d6;
    border-bottom: 1px solid #f1d58b;
    color: #76520b;
    text-align: center;
    font-size: 13px;
  }

  .system-url-warning strong {
    font-weight: 700;
  }

  .system-url-warning code {
    direction: ltr;
    unicode-bidi: isolate;
    padding: 2px 6px;
    border-radius: 4px;
    background: #ffebba;
    font-size: 12px;
  }
</style>
