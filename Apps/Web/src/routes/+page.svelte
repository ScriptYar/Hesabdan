<script lang="ts">
  import {
    LayoutDashboard, ReceiptText, Users, Package, Wallet, ArrowLeftRight,
    ChartNoAxesCombined, Settings, CircleHelp, Bell, Search, Plus, ChevronDown,
    ChevronLeft, Menu, X, ArrowUpLeft, ArrowDownLeft, MoreHorizontal,
    CalendarDays, Sparkles, ShoppingCart, CreditCard, TrendingUp, Clock3,
    FileText, CircleDollarSign, Building2, Command
  } from 'lucide-svelte';

  let active = $state('داشبورد');
  let mobileOpen = $state(false);
  let search = $state('');
  let period = $state('۷ روز اخیر');
  let showNotifications = $state(false);

  const nav = [
    { title: 'میز کار', items: [{label:'داشبورد',icon:LayoutDashboard},{label:'گزارش‌ها',icon:ChartNoAxesCombined}] },
    { title: 'عملیات مالی', items: [{label:'فاکتورها',icon:ReceiptText},{label:'دریافت و پرداخت',icon:ArrowLeftRight},{label:'حساب‌های مالی',icon:Wallet},{label:'اشخاص',icon:Users}] },
    { title: 'مدیریت کسب‌وکار', items: [{label:'کالا و خدمات',icon:Package},{label:'فروش',icon:ShoppingCart},{label:'هزینه‌ها',icon:CreditCard}] }
  ];
  const transactions = [
    {name:'فروش حضوری',person:'علی رضایی',date:'امروز، ۱۰:۴۲',code:'INV-۱۰۴۸',amount:'۱۲,۸۵۰,۰۰۰',type:'in',status:'تکمیل‌شده',initial:'ع‌ر',color:'blue'},
    {name:'خرید مواد اولیه',person:'شرکت پخش بهار',date:'امروز، ۰۹:۱۸',code:'PUR-۱۰۴۷',amount:'۴,۲۵۰,۰۰۰',type:'out',status:'تکمیل‌شده',initial:'ب',color:'orange'},
    {name:'دریافت از مشتری',person:'مریم احمدی',date:'دیروز، ۱۶:۳۰',code:'PAY-۱۰۴۶',amount:'۸,۰۰۰,۰۰۰',type:'in',status:'ثبت‌شده',initial:'م‌ا',color:'purple'},
    {name:'خرید تجهیزات',person:'فروشگاه ابزار نوین',date:'دیروز، ۱۲:۰۵',code:'PUR-۱۰۴۵',amount:'۲,۱۰۰,۰۰۰',type:'out',status:'در انتظار',initial:'ا',color:'green'}
  ];
  const money = (v:string) => v + ' تومان';
</script>

<svelte:head>
  <title>داشبورد | AioBill</title>
  <meta name="description" content="پنل مدیریت و حسابداری AioBill" />
</svelte:head>

<div class="app-shell">
  {#if mobileOpen}
    <button class="scrim" aria-label="بستن منو" onclick={() => mobileOpen = false}></button>
  {/if}
  <aside class:mobile-open={mobileOpen} class="sidebar">
    <div class="brand">
      <div class="brand-mark"><span></span><span></span><span></span></div>
      <div><strong>AioBill</strong><small>مدیریت هوشمند کسب‌وکار</small></div>
      <button class="icon-btn close-menu" aria-label="بستن" onclick={() => mobileOpen = false}><X size={19}/></button>
    </div>

    <button class="workspace">
      <div class="workspace-icon"><Building2 size={18}/></div>
      <div class="workspace-copy"><strong>فروشگاه آریا</strong><small>فضای کاری اصلی</small></div>
      <ChevronDown size={16} class="muted"/>
    </button>

    <div class="nav-scroll">
      {#each nav as group}
        <div class="nav-group">
          <div class="nav-caption">{group.title}</div>
          {#each group.items as item}
            <button class:active={active === item.label} class="nav-item" onclick={() => {active = item.label; mobileOpen = false;}}>
              <item.icon size={18} strokeWidth={1.8}/>
              <span>{item.label}</span>
              {#if item.label === 'فاکتورها'}<span class="nav-count">۴</span>{/if}
            </button>
          {/each}
        </div>
      {/each}
      <div class="nav-group">
        <div class="nav-caption">سیستم</div>
        <button class:active={active === 'تنظیمات'} class="nav-item" onclick={() => active = 'تنظیمات'}><Settings size={18}/><span>تنظیمات</span></button>
        <button class:active={active === 'راهنما'} class="nav-item" onclick={() => active = 'راهنما'}><CircleHelp size={18}/><span>راهنما و پشتیبانی</span></button>
      </div>
    </div>

    <div class="sidebar-bottom">
      <div class="help-card">
        <div class="help-icon"><Sparkles size={17}/></div>
        <strong>دستیار هوشمند</strong>
        <p>برای تحلیل کسب‌وکارتان آماده است.</p>
        <button onclick={() => active = 'دستیار هوشمند'}>گفتگو با دستیار <ChevronLeft size={15}/></button>
      </div>
      <button class="profile">
        <div class="avatar owner">م</div>
        <div class="profile-copy"><strong>مدیر سیستم</strong><small>مدیر کل</small></div>
        <MoreHorizontal size={19} class="muted"/>
      </button>
      <div class="version">AioBill <span>نسخه ۰.۱ آزمایشی</span></div>
    </div>
  </aside>

  <main class="main">
    <header class="topbar">
      <div class="topbar-right">
        <button class="icon-btn mobile-menu" aria-label="باز کردن منو" onclick={() => mobileOpen = true}><Menu size={21}/></button>
        <div class="breadcrumb"><span>فروشگاه آریا</span><ChevronLeft size={14}/><strong>{active}</strong></div>
      </div>
      <div class="topbar-actions">
        <label class="search-box">
          <Search size={17}/>
          <input bind:value={search} placeholder="جستجو در همه بخش‌ها..." />
          <kbd>⌘ K</kbd>
        </label>
        <button class="icon-btn notification-btn" aria-label="اعلان‌ها" onclick={() => showNotifications = !showNotifications}>
          <Bell size={19}/><i></i>
        </button>
        {#if showNotifications}
          <div class="notification-pop"><strong>اعلان‌ها</strong><p>در حال حاضر اعلان جدیدی ندارید.</p></div>
        {/if}
        <div class="top-date"><CalendarDays size={16}/><span>شنبه، ۲۲ آذر ۱۴۰۵</span></div>
      </div>
    </header>

    <div class="content">
      <section class="welcome-row">
        <div>
          <div class="eyebrow"><span class="live-dot"></span> نمای کلی کسب‌وکار</div>
          <h1>روز بخیر، مدیر عزیز <span>✦</span></h1>
          <p>اینجا خلاصه‌ای از وضعیت کسب‌وکارتان را می‌بینید.</p>
        </div>
        <div class="welcome-actions">
          <button class="btn btn-light"><FileText size={17}/> گزارش کامل</button>
          <button class="btn btn-primary"><Plus size={18}/> ثبت عملیات جدید <ChevronDown size={15}/></button>
        </div>
      </section>

      <section class="stats-grid">
        <article class="stat-card">
          <div class="stat-head"><span>فروش امروز</span><span class="stat-icon blue-bg"><TrendingUp size={18}/></span></div>
          <div class="stat-value">۲۴,۸۵۰,۰۰۰ <small>تومان</small></div>
          <div class="stat-foot"><span class="positive"><ArrowUpLeft size={14}/> ۱۲.۸٪</span><span>نسبت به روز قبل</span><div class="sparkline blue-line"><svg viewBox="0 0 100 32"><path d="M1 25 C12 22 13 27 23 18 S38 23 48 13 S61 19 70 9 S86 14 99 2"/></svg></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>دریافت‌ها</span><span class="stat-icon green-bg"><ArrowDownLeft size={18}/></span></div>
          <div class="stat-value">۱۸,۲۰۰,۰۰۰ <small>تومان</small></div>
          <div class="stat-foot"><span class="positive"><ArrowUpLeft size={14}/> ۸.۲٪</span><span>نسبت به روز قبل</span><div class="sparkline green-line"><svg viewBox="0 0 100 32"><path d="M1 27 C13 19 15 24 26 15 S38 20 48 17 S62 6 72 12 S88 8 99 2"/></svg></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>پرداخت‌ها</span><span class="stat-icon orange-bg"><ArrowUpLeft size={18}/></span></div>
          <div class="stat-value">۶,۶۵۰,۰۰۰ <small>تومان</small></div>
          <div class="stat-foot"><span class="negative"><ArrowDownLeft size={14}/> ۳.۱٪</span><span>نسبت به روز قبل</span><div class="sparkline orange-line"><svg viewBox="0 0 100 32"><path d="M1 7 C14 12 16 4 27 13 S39 8 50 19 S64 10 74 22 S88 16 99 29"/></svg></div></div>
        </article>
        <article class="stat-card">
          <div class="stat-head"><span>مانده حساب‌ها</span><span class="stat-icon violet-bg"><Wallet size={18}/></span></div>
          <div class="stat-value">۱۲۸,۴۰۰,۰۰۰ <small>تومان</small></div>
          <div class="stat-foot"><span class="neutral">۳ حساب فعال</span><span>موجودی کل</span><div class="sparkline violet-line"><svg viewBox="0 0 100 32"><path d="M1 26 C13 20 17 24 27 17 S39 20 50 11 S63 18 73 9 S88 10 99 3"/></svg></div></div>
        </article>
      </section>

      <section class="middle-grid">
        <article class="panel chart-panel">
          <div class="panel-head">
            <div><h2>روند درآمد و هزینه</h2><p>مقایسه ورودی و خروجی مالی کسب‌وکار</p></div>
            <button class="select-btn" onclick={() => period = period === '۷ روز اخیر' ? '۳۰ روز اخیر' : '۷ روز اخیر'}>{period}<ChevronDown size={15}/></button>
          </div>
          <div class="chart-summary">
            <div><span class="legend income"></span><span>درآمد</span><strong>۸۶,۴۰۰,۰۰۰</strong></div>
            <div><span class="legend expense"></span><span>هزینه</span><strong>۳۲,۸۰۰,۰۰۰</strong></div>
          </div>
          <div class="chart-wrap">
            <div class="y-labels"><span>۳۰ م</span><span>۲۰ م</span><span>۱۰ م</span><span>۰</span></div>
            <svg class="chart" viewBox="0 0 660 205" preserveAspectRatio="none" role="img" aria-label="نمودار روند درآمد و هزینه">
              <defs>
                <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#4f7df3" stop-opacity=".18"/><stop offset="100%" stop-color="#4f7df3" stop-opacity="0"/></linearGradient>
                <linearGradient id="expenseFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#f2a45d" stop-opacity=".13"/><stop offset="100%" stop-color="#f2a45d" stop-opacity="0"/></linearGradient>
              </defs>
              {#each [15,68,121,174] as y}<line x1="0" x2="660" y1={y} y2={y} stroke="#edf0f5" stroke-dasharray="4 5"/>{/each}
              <path d="M0 139 C45 130 53 89 110 101 S173 136 220 83 S281 98 330 66 S390 92 440 48 S501 72 550 35 S620 43 660 18 L660 174 L0 174Z" fill="url(#incomeFill)"/>
              <path d="M0 139 C45 130 53 89 110 101 S173 136 220 83 S281 98 330 66 S390 92 440 48 S501 72 550 35 S620 43 660 18" fill="none" stroke="#527cf0" stroke-width="3" stroke-linecap="round"/>
              <path d="M0 158 C45 151 62 133 110 142 S173 155 220 126 S282 142 330 119 S390 143 440 107 S500 130 550 95 S620 114 660 83 L660 174 L0 174Z" fill="url(#expenseFill)"/>
              <path d="M0 158 C45 151 62 133 110 142 S173 155 220 126 S282 142 330 119 S390 143 440 107 S500 130 550 95 S620 114 660 83" fill="none" stroke="#e9a15f" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="x-labels"><span>شنبه</span><span>یکشنبه</span><span>دوشنبه</span><span>سه‌شنبه</span><span>چهارشنبه</span><span>پنجشنبه</span><span>جمعه</span></div>
        </article>

        <article class="panel balance-panel">
          <div class="panel-head"><div><h2>خلاصه حساب‌ها</h2><p>موجودی به تفکیک حساب مالی</p></div><button class="more-btn" aria-label="بیشتر"><MoreHorizontal size={20}/></button></div>
          <div class="balance-total"><span>مجموع موجودی</span><strong>۱۲۸,۴۰۰,۰۰۰ <small>تومان</small></strong></div>
          <div class="balance-list">
            <div class="balance-item"><div class="balance-symbol bank"><Building2 size={18}/></div><div class="balance-info"><strong>بانک ملت</strong><small>حساب بانکی · IRR</small></div><strong class="balance-amount">۸۵,۰۰۰,۰۰۰</strong></div>
            <div class="balance-item"><div class="balance-symbol cash"><Wallet size={18}/></div><div class="balance-info"><strong>صندوق فروشگاه</strong><small>صندوق نقدی · IRR</small></div><strong class="balance-amount">۳۲,۴۰۰,۰۰۰</strong></div>
            <div class="balance-item"><div class="balance-symbol dollar"><CircleDollarSign size={18}/></div><div class="balance-info"><strong>کیف پول ارزی</strong><small>USD · معادل پایه</small></div><strong class="balance-amount">۱۱,۰۰۰,۰۰۰</strong></div>
          </div>
          <button class="text-link" onclick={() => active = 'حساب‌های مالی'}>مشاهده همه حساب‌ها <ChevronLeft size={15}/></button>
        </article>
      </section>

      <section class="panel transactions-panel">
        <div class="panel-head transactions-head">
          <div><h2>آخرین تراکنش‌ها</h2><p>آخرین فعالیت‌های مالی ثبت‌شده در کسب‌وکار</p></div>
          <button class="btn btn-light btn-small" onclick={() => active = 'دریافت و پرداخت'}>مشاهده همه <ChevronLeft size={15}/></button>
        </div>
        <div class="table-scroll">
          <table>
            <thead><tr><th>شرح عملیات</th><th>طرف حساب</th><th>شماره سند</th><th>تاریخ</th><th>مبلغ (تومان)</th><th>وضعیت</th><th></th></tr></thead>
            <tbody>
              {#each transactions as t}
                <tr>
                  <td><div class="transaction-name"><span class="transaction-icon {t.type}">{#if t.type === 'in'}<ArrowDownLeft size={16}/>{:else}<ArrowUpLeft size={16}/>{/if}</span><strong>{t.name}</strong></div></td>
                  <td><div class="person-cell"><span class="avatar {t.color}">{t.initial}</span>{t.person}</div></td>
                  <td class="code-cell">{t.code}</td><td class="date-cell">{t.date}</td>
                  <td class:amount-in={t.type === 'in'} class:amount-out={t.type === 'out'} class="amount-cell">{t.type === 'in' ? '+' : '−'} {t.amount}</td>
                  <td><span class:done={t.status === 'تکمیل‌شده'} class:pending={t.status === 'در انتظار'} class="status">{t.status}</span></td>
                  <td><button class="row-more" aria-label="گزینه‌ها"><MoreHorizontal size={18}/></button></td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      </section>

      <footer class="footer"><span>© ۱۴۰۵ AioBill</span><span><i></i> همه سرویس‌ها در دسترس هستند</span><span>ساخته‌شده برای مدیریت بهتر کسب‌وکار</span></footer>
    </div>
  </main>
</div>

<style>
  :global(body){background:#f5f7fb}
  .app-shell{min-height:100vh;display:flex}
  .sidebar{width:258px;background:#fff;border-left:1px solid #e9edf4;position:fixed;inset:0 0 0 auto;z-index:20;display:flex;flex-direction:column;padding:23px 16px 14px}
  .brand{display:flex;align-items:center;gap:11px;padding:0 8px 23px;border-bottom:1px solid #f0f2f6}
  .brand strong{display:block;font-size:19px;letter-spacing:-.7px;color:#18243a}.brand small{display:block;color:#9aa3b3;font-size:10px;margin-top:2px}
  .brand-mark{width:35px;height:35px;border-radius:11px;background:#315fe9;display:flex;align-items:center;justify-content:center;gap:2px;transform:rotate(-5deg)}
  .brand-mark span{width:4px;border-radius:4px;background:white;display:block}.brand-mark span:nth-child(1){height:12px;opacity:.72}.brand-mark span:nth-child(2){height:20px}.brand-mark span:nth-child(3){height:15px;opacity:.85}
  .workspace{margin:18px 0 23px;padding:10px;border:1px solid #edf0f5;background:#fbfcfe;border-radius:12px;display:flex;align-items:center;text-align:right;gap:10px;width:100%}
  .workspace-icon{width:35px;height:35px;display:grid;place-items:center;border-radius:9px;background:#eaf0ff;color:#416be5}.workspace-copy{flex:1}.workspace-copy strong,.workspace-copy small{display:block}.workspace-copy strong{font-size:12px;color:#26334a}.workspace-copy small{font-size:10px;color:#9ba5b5;margin-top:3px}
  .muted{color:#aab2c0}.nav-scroll{overflow:auto;flex:1}.nav-group{margin-bottom:21px}.nav-caption{font-size:10px;color:#a6afbd;padding:0 12px 9px}
  .nav-item{height:42px;width:100%;border:0;background:transparent;display:flex;align-items:center;gap:12px;padding:0 12px;border-radius:9px;color:#68758a;text-align:right;font-size:12px;margin:2px 0;transition:.18s}
  .nav-item:hover{background:#f7f8fc;color:#345fda}.nav-item.active{background:#edf2ff;color:#315fe9;font-weight:700}.nav-item span:nth-child(2){flex:1}
  .nav-count{font-size:10px;background:#fff;color:#5a78d6;border:1px solid #e0e8ff;border-radius:6px;padding:2px 6px}
  .sidebar-bottom{padding-top:12px}.help-card{padding:13px;border-radius:12px;background:linear-gradient(135deg,#f0f4ff,#f8f9ff);border:1px solid #e8edff}.help-icon{width:28px;height:28px;display:grid;place-items:center;background:#e1e9ff;color:#426ce7;border-radius:8px;margin-bottom:8px}.help-card strong{font-size:11px}.help-card p{font-size:10px;color:#8b96a9;margin:5px 0 9px}.help-card button{border:0;background:none;color:#4269db;font-size:10px;padding:0;display:flex;align-items:center;gap:3px}
  .profile{display:flex;align-items:center;gap:9px;width:100%;border:0;background:none;padding:15px 3px 11px;text-align:right}.avatar{width:29px;height:29px;display:grid;place-items:center;border-radius:9px;font-size:10px;font-weight:700;flex-shrink:0}.avatar.owner{background:#e8edff;color:#4167d6}.profile-copy{flex:1}.profile-copy strong,.profile-copy small{display:block}.profile-copy strong{font-size:11px}.profile-copy small{font-size:10px;color:#9ba4b2;margin-top:3px}.version{border-top:1px solid #f0f2f6;padding:10px 4px 0;font-size:10px;color:#8994a6}.version span{float:left;color:#b1b8c4}
  .main{width:calc(100% - 258px);margin-right:258px;min-height:100vh}.topbar{height:70px;background:rgba(255,255,255,.88);border-bottom:1px solid #edf0f5;display:flex;align-items:center;justify-content:space-between;padding:0 34px;position:sticky;top:0;z-index:10;backdrop-filter:blur(12px)}
  .breadcrumb{display:flex;align-items:center;gap:9px;font-size:11px;color:#9ba4b3}.breadcrumb strong{color:#354258;font-weight:600}.topbar-actions{display:flex;align-items:center;gap:17px;position:relative}
  .search-box{height:36px;width:240px;border:1px solid #edf0f5;border-radius:9px;display:flex;align-items:center;gap:8px;padding:0 10px;color:#9ba5b4;background:#fafbfd}.search-box input{width:100%;border:0;outline:0;background:transparent;font-size:10px;color:#344054}.search-box kbd{font-size:9px;border:1px solid #e4e8ef;border-radius:4px;padding:2px 4px;white-space:nowrap;color:#a3adbb}
  .icon-btn{width:36px;height:36px;border:1px solid #edf0f5;border-radius:9px;background:#fff;color:#6d798c;display:grid;place-items:center;position:relative}.notification-btn i{position:absolute;width:6px;height:6px;background:#ee796c;border:1px solid white;border-radius:50%;top:7px;right:8px}.top-date{display:flex;align-items:center;gap:7px;color:#8994a5;font-size:10px}.notification-pop{position:absolute;top:45px;left:120px;background:white;border:1px solid #edf0f5;box-shadow:0 12px 35px #17203318;border-radius:11px;padding:15px;width:220px;z-index:15}.notification-pop strong{font-size:12px}.notification-pop p{font-size:11px;color:#8994a5;margin-bottom:0}
  .content{max-width:1510px;margin:0 auto;padding:30px 34px 18px}.welcome-row{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:25px}.eyebrow{display:flex;align-items:center;gap:7px;color:#8390a3;font-size:10px}.live-dot{width:6px;height:6px;border-radius:50%;background:#48b78a;box-shadow:0 0 0 3px #e6f7ef}.welcome-row h1{font-size:22px;letter-spacing:-.5px;margin:9px 0 5px;color:#1c2940}.welcome-row h1 span{font-size:16px;color:#e9b65c}.welcome-row p{font-size:11px;color:#98a2b1;margin:0}.welcome-actions{display:flex;gap:9px}
  .btn{height:38px;border-radius:9px;padding:0 13px;display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:600}.btn-light{border:1px solid #e8ecf3;background:#fff;color:#657187}.btn-primary{background:#315fe9;color:white;border:1px solid #315fe9;box-shadow:0 4px 10px #315fe922}.btn-small{height:32px;font-size:10px}
  .stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-bottom:16px}.stat-card,.panel{background:#fff;border:1px solid #edf0f5;border-radius:13px;box-shadow:0 2px 8px #17203304}.stat-card{padding:16px 17px 13px;min-width:0}.stat-head{display:flex;justify-content:space-between;align-items:center;color:#8994a5;font-size:10px}.stat-icon{width:32px;height:32px;border-radius:9px;display:grid;place-items:center}.blue-bg{background:#edf2ff;color:#4772e8}.green-bg{background:#eaf8f1;color:#3ca77b}.orange-bg{background:#fff3e8;color:#e49a50}.violet-bg{background:#f2efff;color:#8771d9}.stat-value{font-size:20px;font-weight:750;letter-spacing:-.6px;color:#202d43;margin:13px 0 12px;white-space:nowrap}.stat-value small{font-size:9px;color:#9aa4b2;font-weight:400;letter-spacing:0}.stat-foot{display:flex;align-items:center;gap:5px;color:#a1aab8;font-size:9px;position:relative}.positive,.negative,.neutral{display:inline-flex;align-items:center;font-weight:700;gap:1px}.positive{color:#38a77b}.negative{color:#e18a62}.neutral{color:#75839a}.sparkline{width:57px;height:25px;margin-right:auto}.sparkline svg{width:100%;height:100%;overflow:visible}.sparkline path{fill:none;stroke-width:2.2;stroke-linecap:round}.blue-line path{stroke:#5d83ec}.green-line path{stroke:#52b58a}.orange-line path{stroke:#e6a15f}.violet-line path{stroke:#9581df}
  .middle-grid{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(310px,1fr);gap:15px;margin-bottom:16px}.panel{padding:18px 19px}.panel-head{display:flex;align-items:flex-start;justify-content:space-between}.panel-head h2{font-size:13px;color:#253249;margin:0 0 5px}.panel-head p{font-size:10px;color:#a0a9b7;margin:0}.select-btn,.more-btn{height:31px;border:1px solid #edf0f5;background:#fff;border-radius:7px;color:#748096;display:flex;align-items:center;gap:9px;padding:0 9px;font-size:10px}.more-btn{width:30px;justify-content:center;padding:0}.chart-summary{display:flex;gap:23px;margin-top:22px}.chart-summary>div{display:grid;grid-template-columns:8px auto;column-gap:7px;align-items:center;font-size:10px;color:#9aa4b3}.chart-summary strong{grid-column:2;font-size:12px;color:#36435a;margin-top:3px}.legend{width:7px;height:7px;border-radius:2px;grid-row:span 2}.legend.income{background:#527cf0}.legend.expense{background:#e9a15f}.chart-wrap{height:155px;display:flex;margin-top:12px;gap:12px}.y-labels{display:flex;flex-direction:column;justify-content:space-between;color:#aab3c0;font-size:9px;padding:3px 0 0}.chart{width:100%;height:100%;overflow:visible}.x-labels{display:flex;justify-content:space-between;margin-right:28px;color:#aab3c0;font-size:9px}
  .balance-total{background:#f8faff;border:1px solid #eef2ff;border-radius:9px;padding:13px;margin:17px 0 7px}.balance-total span,.balance-total strong{display:block}.balance-total span{font-size:9px;color:#9ba5b5}.balance-total strong{font-size:17px;color:#273650;margin-top:5px}.balance-total small{font-size:9px;color:#9ba5b5;font-weight:400}.balance-list{display:flex;flex-direction:column}.balance-item{display:flex;align-items:center;gap:9px;padding:10px 0;border-bottom:1px solid #f1f3f7}.balance-symbol{width:31px;height:31px;border-radius:8px;display:grid;place-items:center}.balance-symbol.bank{background:#edf2ff;color:#5277df}.balance-symbol.cash{background:#eaf8f1;color:#4baa82}.balance-symbol.dollar{background:#fff4e9;color:#dd9a55}.balance-info{flex:1}.balance-info strong,.balance-info small{display:block}.balance-info strong{font-size:10px;color:#445168}.balance-info small{font-size:9px;color:#a4adba;margin-top:3px}.balance-amount{font-size:10px;color:#35435b}.text-link{border:0;background:none;color:#416be2;font-size:10px;display:flex;align-items:center;gap:3px;padding:13px 0 0}
  .transactions-panel{padding-bottom:5px}.transactions-head{align-items:center;margin-bottom:15px}.table-scroll{overflow-x:auto}table{width:100%;border-collapse:collapse;white-space:nowrap}thead{background:#fafbfd}th{text-align:right;font-size:9px;color:#9ba5b3;font-weight:500;padding:11px 10px}td{padding:12px 10px;border-bottom:1px solid #f1f3f7;font-size:10px;color:#657187}tbody tr:last-child td{border-bottom:0}.transaction-name,.person-cell{display:flex;align-items:center;gap:8px}.transaction-name strong{font-size:10px;color:#3c4960;font-weight:600}.transaction-icon{width:27px;height:27px;border-radius:8px;display:grid;place-items:center}.transaction-icon.in{background:#eaf8f1;color:#41a77b}.transaction-icon.out{background:#fff2e8;color:#e29b5d}.person-cell{font-size:10px}.avatar.blue{background:#eaf0ff;color:#5274d7}.avatar.orange{background:#fff0e3;color:#d99454}.avatar.purple{background:#f2edff;color:#8c76d5}.avatar.green{background:#e8f7ef;color:#45a57c}.code-cell{color:#929daf;font-size:9px;direction:ltr;text-align:right}.date-cell{color:#929daf;font-size:9px}.amount-cell{font-weight:700;direction:ltr;text-align:right}.amount-in{color:#37a47a}.amount-out{color:#e09558}.status{font-size:9px;padding:4px 8px;border-radius:5px;background:#f3f5f8;color:#8994a4}.status.done{background:#eaf8f1;color:#3d9d75}.status.pending{background:#fff5e8;color:#d6944f}.row-more{border:0;background:none;color:#aab2bf;padding:3px}
  .footer{display:flex;justify-content:space-between;padding:18px 2px 5px;color:#a9b1be;font-size:9px}.footer span:nth-child(2){display:flex;align-items:center;gap:6px}.footer i{width:6px;height:6px;border-radius:50%;background:#4cb58a}.mobile-menu,.close-menu{display:none}.scrim{display:none}
  @media(max-width:1250px){.content{padding:25px 22px}.topbar{padding:0 22px}.stat-value{font-size:17px}.stats-grid{gap:10px}.middle-grid{grid-template-columns:minmax(0,1.5fr) minmax(290px,1fr)}}
  @media(max-width:1000px){.sidebar{width:235px}.main{width:calc(100% - 235px);margin-right:235px}.stats-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.middle-grid{grid-template-columns:1fr}.balance-panel{min-height:auto}}
  @media(max-width:700px){.sidebar{transform:translateX(105%);transition:transform .25s ease;width:275px;box-shadow:-12px 0 35px #17203314}.sidebar.mobile-open{transform:translateX(0)}.main{width:100%;margin-right:0}.topbar{height:60px;padding:0 15px}.mobile-menu{display:grid}.topbar-right{display:flex;align-items:center;gap:10px}.breadcrumb{font-size:10px}.top-date{display:none}.search-box{width:36px;padding:0;justify-content:center;border:0;background:transparent}.search-box input,.search-box kbd{display:none}.topbar-actions{gap:8px}.notification-btn{width:34px;height:34px}.content{padding:23px 14px 14px}.welcome-row{align-items:flex-start;gap:15px;flex-direction:column}.welcome-row h1{font-size:20px}.welcome-actions{width:100%}.welcome-actions .btn{flex:1;justify-content:center}.stats-grid{gap:9px}.stat-card{padding:13px 12px}.stat-value{font-size:16px;margin:10px 0}.stat-value small{font-size:8px}.stat-foot{font-size:8px;flex-wrap:wrap}.sparkline{width:42px}.middle-grid{gap:10px}.panel{padding:15px 13px}.chart-wrap{height:135px}.x-labels{font-size:8px;margin-right:23px}.transactions-panel{padding:15px 12px 5px}.transactions-head{gap:8px}.footer span:last-child{display:none}.scrim{display:block;position:fixed;inset:0;background:#17203366;border:0;z-index:19}.close-menu{display:grid;margin-right:auto;width:30px;height:30px;border:0;background:transparent}.version{font-size:9px}}
  @media(max-width:390px){.stats-grid{grid-template-columns:1fr}.stat-card{padding:13px 15px}.stat-value{font-size:19px}.welcome-actions{gap:6px}.welcome-actions .btn{font-size:10px;padding:0 8px}.chart-summary{gap:13px}}
</style>