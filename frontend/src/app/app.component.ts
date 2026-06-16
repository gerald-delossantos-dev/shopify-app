import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink, RouterLinkActive], template: `
<div class="shell">
  <aside class="side"><div class="brand"><span class="spark">✱</span><div><b>NovaBoost</b><small>Shopify App</small></div></div>
  <nav><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">▦ Dashboard</a><a routerLink="/orders" routerLinkActive="active">▣ Orders</a><a routerLink="/products" routerLinkActive="active">◇ Products</a><a routerLink="/customers" routerLinkActive="active">♙ Customers</a><a routerLink="/analytics">♬ Analytics</a><a routerLink="/discounts">🏷 Discounts</a><a routerLink="/automations">⚙ Automations</a><a routerLink="/settings">☼ Settings</a></nav>
  <div class="upgrade"><div class="rocket">🚀</div><b>Unlock Premium Features</b><p>Advanced insights, automation and priority support.</p><a routerLink="/subscribe">Upgrade Now</a></div><div class="help">🎧 <span><b>Need Help?</b><small>Docs and support</small></span></div></aside>
  <main><header class="top"><button class="hamb">☰</button><div><h2>Welcome back, Store Owner! 👋</h2><p>Here's what's happening with your store today.</p></div><div class="top-actions"><button>☼</button><select><option>🛍 My Awesome Store</option></select><div class="avatar">SO</div></div></header><router-outlet /></main>
</div>`}) export class AppComponent {}
