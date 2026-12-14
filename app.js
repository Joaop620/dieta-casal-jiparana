(function () {
  "use strict";

  var STORAGE_KEY_V3 = "dieta_casal_jiparana_v3";
  var STORAGE_KEY_V2 = "dieta_casal_jiparana_v2";
  var STORAGE_KEY_V1 = "dieta_casal_jiparana_v1";
  var DATA = window.DIETA_DATA;

  var brlFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  function formatBRL(value) {
    return brlFormatter.format(Number(value) || 0);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function roundQty(num) {
    return Math.round((Number(num) || 0) * 100) / 100;
  }

  function getTodayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getDefaultBudgetCap(periodId, includeKitchen, includeMoveIn) {
    if (periodId === "semana") {
      return includeMoveIn ? 480 : includeKitchen ? 300 : 250;
    }
    if (periodId === "restante_mes") {
      return includeMoveIn ? 850 : includeKitchen ? 660 : 590;
    }
    return includeMoveIn ? 1200 : 1020;
  }

  function cloneWeeklyPlan() {
    return DATA.defaultWeeklyPlan.map(function (d) {
      return Object.assign({}, d);
    });
  }

  function createDefaultState() {
    return {
      theme: "light",
      activeTab: "compras",
      focusMode: false,
      period: "restante_mes",
      includeKitchen: true,
      includeMoveIn: true,
      moveCheckedToBottom: false,
      marketFilter: "all",
      categoryFilter: "all",
      statusFilter: "all",
      sortBy: "category",
      searchQuery: "",
      budgetCaps: {
        semana: 480,
        restante_mes: 850,
        mes_cheio: 1200
      },
      checkedItems: {},
      pantryItems: {},
      qtyOverrides: {},
      priceOverrides: {},
      customItems: [],
      purchaseHistory: [],
      dietView: "both",
      dietWeightMode: "cooked",
      beanMode: "sem_feijao",
      selectedMealOptions: {
        cafe: "cafe_cuscuz",
        almoco: "almoco_frango",
        lanche: "lanche_vitamina",
        jantar: "jantar_arroz"
      },
      mealsDoneToday: {},
      openRecipes: {},
      waterMl: {
        ele: 1500,
        ela: 1000
      },
      weightsKg: {
        ele: DATA.profiles.ele.initialWeightKg,
        ela: DATA.profiles.ela.initialWeightKg
      },
      targetWeightsKg: {
        ele: DATA.profiles.ele.targetWeightKg,
        ela: DATA.profiles.ela.targetWeightKg
      },
      weightLog: [
        { id: "w_init_ele", person: "ele", date: "2026-12-14", weight: 120.0 },
        { id: "w_init_ela", person: "ela", date: "2026-12-14", weight: 62.0 }
      ],
      streakDays: 0,
      weeklyPlan: cloneWeeklyPlan(),
      prepDays: 5,
      prepStepsDone: {}
    };
  }

  function loadState() {
    var def = createDefaultState();
    try {
      var rawV3 = localStorage.getItem(STORAGE_KEY_V3);
      var raw = rawV3 || localStorage.getItem(STORAGE_KEY_V2) || localStorage.getItem(STORAGE_KEY_V1);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      var migratedWeekly = Array.isArray(parsed.weeklyPlan) && parsed.weeklyPlan.length === 7 ? parsed.weeklyPlan : def.weeklyPlan;
      if (!rawV3) {
        migratedWeekly = migratedWeekly.map(function (d) {
          return Object.assign({}, d, {
            lunch: String(d.lunch || "").replace(/arroz\/feijão/gi, "arroz e legumes"),
            dinner: String(d.dinner || "").replace(/arroz\/feijão/gi, "arroz e legumes")
          });
        });
      }
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        activeTab: parsed.activeTab || def.activeTab,
        focusMode: Boolean(parsed.focusMode),
        period: parsed.period || def.period,
        includeKitchen: typeof parsed.includeKitchen === "boolean" ? parsed.includeKitchen : def.includeKitchen,
        includeMoveIn: typeof parsed.includeMoveIn === "boolean" ? parsed.includeMoveIn : def.includeMoveIn,
        moveCheckedToBottom: Boolean(parsed.moveCheckedToBottom),
        marketFilter: parsed.marketFilter || "all",
        categoryFilter: parsed.categoryFilter || "all",
        statusFilter: parsed.statusFilter || "all",
        sortBy: parsed.sortBy || "category",
        searchQuery: parsed.searchQuery || "",
        budgetCaps: Object.assign({}, def.budgetCaps, parsed.budgetCaps || {}),
        checkedItems: parsed.checkedItems || {},
        pantryItems: parsed.pantryItems || {},
        qtyOverrides: parsed.qtyOverrides || {},
        priceOverrides: parsed.priceOverrides || {},
        customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
        purchaseHistory: Array.isArray(parsed.purchaseHistory) ? parsed.purchaseHistory : [],
        dietView: parsed.dietView || "both",
        dietWeightMode: parsed.dietWeightMode || "cooked",
        beanMode: rawV3 && ["sem_feijao", "lentilha", "feijao"].indexOf(parsed.beanMode) >= 0 ? parsed.beanMode : "sem_feijao",
        selectedMealOptions: Object.assign({}, def.selectedMealOptions, parsed.selectedMealOptions || {}),
        mealsDoneToday: parsed.mealsDoneToday || {},
        openRecipes: parsed.openRecipes || {},
        waterMl: Object.assign({}, def.waterMl, parsed.waterMl || {}),
        weightsKg: Object.assign({}, def.weightsKg, parsed.weightsKg || {}),
        targetWeightsKg: Object.assign({}, def.targetWeightsKg, parsed.targetWeightsKg || {}),
        weightLog: Array.isArray(parsed.weightLog) && parsed.weightLog.length ? parsed.weightLog : def.weightLog,
        streakDays: Number(parsed.streakDays) || 0,
        weeklyPlan: migratedWeekly,
        prepDays: [3, 5, 7].indexOf(Number(parsed.prepDays)) >= 0 ? Number(parsed.prepDays) : 5,
        prepStepsDone: parsed.prepStepsDone || {}
      };
    } catch (e) {
      return def;
    }
  }

  var state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(state));
    } catch (e) {
      // ignora erro de storage
    }
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.remove();
    }, 2600);
  }

  function getCategoryMap() {
    var map = {};
    DATA.categories.forEach(function (c) {
      map[c.id] = c;
    });
    return map;
  }

  function getMarketMap() {
    var map = {};
    DATA.markets.forEach(function (m) {
      map[m.id] = m;
    });
    return map;
  }

  function getAllItems() {
    return DATA.shoppingItems.concat(state.customItems);
  }

  function isCategoryActive(categoryId) {
    var cat = getCategoryMap()[categoryId];
    if (!cat) return true;
    if (cat.group === "kitchen" && !state.includeKitchen) return false;
    if (cat.group === "movein" && !state.includeMoveIn) return false;
    return true;
  }

  function getActivePeriodItems() {
    return getAllItems().filter(function (item) {
      return isCategoryActive(item.category);
    });
  }

  function getQtyOverrideKey(itemId) {
    return state.period + "::" + itemId;
  }

  function getItemDefaultQty(item) {
    if (item.isCustom) return Number(item.qtyValue) || 1;
    return Number(item.qty[state.period]) || 0;
  }

  function getItemQty(item) {
    var key = getQtyOverrideKey(item.id);
    if (Object.prototype.hasOwnProperty.call(state.qtyOverrides, key)) {
      return Number(state.qtyOverrides[key]);
    }
    return getItemDefaultQty(item);
  }

  function getItemUnitPrice(item) {
    if (Object.prototype.hasOwnProperty.call(state.priceOverrides, item.id)) {
      return Number(state.priceOverrides[item.id]);
    }
    return Number(item.unitPrice) || 0;
  }

  function isItemChecked(itemId) {
    return Boolean(state.checkedItems[itemId]);
  }

  function isItemPantry(itemId) {
    return Boolean(state.pantryItems[itemId]);
  }

  function isItemEdited(item) {
    var qtyKey = getQtyOverrideKey(item.id);
    return (
      Object.prototype.hasOwnProperty.call(state.qtyOverrides, qtyKey) ||
      Object.prototype.hasOwnProperty.call(state.priceOverrides, item.id)
    );
  }

  function computeShoppingStats() {
    var activeItems = getActivePeriodItems();
    var catMap = getCategoryMap();

    var totalToBuy = 0;
    var pantrySaved = 0;
    var baselineTotal = 0;
    var foodTotal = 0;
    var moveInTotal = 0;
    var inCartTotal = 0;
    var checkedCount = 0;
    var buyableCount = 0;
    var byMarket = {};
    var byCategory = {};

    DATA.markets.forEach(function (m) {
      byMarket[m.id] = { count: 0, total: 0 };
    });
    DATA.categories.forEach(function (c) {
      byCategory[c.id] = { total: 0, label: c.label, group: c.group };
    });

    activeItems.forEach(function (item) {
      var qty = getItemQty(item);
      var price = getItemUnitPrice(item);
      var lineTotal = roundQty(qty * price);
      var baseLine = roundQty(getItemDefaultQty(item) * (Number(item.unitPrice) || 0));

      if (isItemPantry(item.id)) {
        pantrySaved += lineTotal;
        return;
      }

      buyableCount += 1;
      totalToBuy += lineTotal;
      baselineTotal += baseLine;

      var cat = catMap[item.category];
      if (cat && cat.group === "movein") {
        moveInTotal += lineTotal;
      } else {
        foodTotal += lineTotal;
      }

      if (byCategory[item.category]) {
        byCategory[item.category].total += lineTotal;
      }

      if (isItemChecked(item.id)) {
        checkedCount += 1;
        inCartTotal += lineTotal;
      }

      if (!byMarket[item.market]) {
        byMarket[item.market] = { count: 0, total: 0 };
      }
      byMarket[item.market].count += 1;
      byMarket[item.market].total += lineTotal;
    });

    return {
      totalAllItems: activeItems.length,
      buyableCount: buyableCount,
      checkedCount: checkedCount,
      totalPlanned: roundQty(totalToBuy),
      pantrySaved: roundQty(pantrySaved),
      baselineTotal: roundQty(baselineTotal),
      foodTotal: roundQty(foodTotal),
      moveInTotal: roundQty(moveInTotal),
      inCartTotal: roundQty(inCartTotal),
      remainingTotal: roundQty(totalToBuy - inCartTotal),
      byMarket: byMarket,
      byCategory: byCategory
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var label = document.getElementById("theme-label");
    if (label) label.textContent = state.theme === "dark" ? "Claro" : "Escuro";
  }

  function applyFocusMode() {
    document.body.classList.toggle("is-focus-mode", state.focusMode && state.activeTab === "compras");
    var btn = document.getElementById("btn-focus-mode");
    if (btn) {
      btn.classList.toggle("is-active", state.focusMode);
      btn.textContent = state.focusMode ? "Sair modo corredor" : "Modo corredor";
    }
  }

  function updateHeaderSummary() {
    var eleW = Number(state.weightsKg.ele) || DATA.profiles.ele.initialWeightKg;
    var eleTarget = Number(state.targetWeightsKg.ele) || DATA.profiles.ele.targetWeightKg;
    var elaW = Number(state.weightsKg.ela) || DATA.profiles.ela.initialWeightKg;

    document.getElementById("hero-ele-summary").textContent =
      eleW + " kg -> Meta " + eleTarget + " kg · 2.515 kcal";
    document.getElementById("hero-ela-summary").textContent =
      elaW + " kg · 1.750 kcal";
    document.getElementById("header-streak-badge").textContent =
      state.streakDays + (state.streakDays === 1 ? " dia seguido" : " dias seguidos");
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll(".tab-btn, .mob-nav-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-tab") === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.id === "panel-" + tabId);
    });

    var stickyBar = document.getElementById("sticky-cart-bar");
    if (stickyBar) {
      stickyBar.classList.toggle("hidden", tabId !== "compras");
    }

    applyFocusMode();
  }

  // compras
  function renderPeriodSegmented() {
    var wrap = document.getElementById("period-segmented");
    if (!wrap) return;
    wrap.innerHTML = DATA.periods
      .map(function (p) {
        var active = p.id === state.period ? "is-active" : "";
        return (
          '<button type="button" class="period-btn ' + active + '" data-period="' + p.id + '">' +
          "<strong>" + escapeHtml(p.label) + "</strong>" +
          "<span>" + escapeHtml(p.sublabel) + "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderCategorySelect() {
    var select = document.getElementById("select-category");
    if (!select) return;
    var optionsHtml = ['<option value="all">Todas as categorias</option>'];
    DATA.categories.forEach(function (cat) {
      if (isCategoryActive(cat.id)) {
        optionsHtml.push(
          '<option value="' + cat.id + '">' + escapeHtml(cat.label) + "</option>"
        );
      }
    });
    select.innerHTML = optionsHtml.join("");
    if (!isCategoryActive(state.categoryFilter)) {
      state.categoryFilter = "all";
    }
    select.value = state.categoryFilter;
  }

  function renderBudgetBreakdown(stats) {
    var bar = document.getElementById("budget-stacked-bar");
    var legend = document.getElementById("budget-stacked-legend");
    var pantryBadge = document.getElementById("pantry-saved-badge");
    if (!bar || !legend) return;

    if (pantryBadge) {
      pantryBadge.classList.toggle("hidden", stats.pantrySaved <= 0);
      pantryBadge.textContent = formatBRL(stats.pantrySaved) + " já tem em casa";
    }

    var palette = {
      proteinas: "#1d5c42",
      graos: "#367359",
      laticinios: "#528c73",
      hortifruti: "#75a690",
      cozinha: "#6b655c",
      mudanca_limpeza: "#8a8378",
      mudanca_higiene: "#a8a195",
      mudanca_utensilios: "#c4bdb1"
    };

    var total = stats.totalPlanned || 1;
    var segs = [];
    var leg = [];

    DATA.categories.forEach(function (cat) {
      if (!isCategoryActive(cat.id)) return;
      var info = stats.byCategory[cat.id];
      if (!info || info.total <= 0) return;
      var pct = Math.max(2, Math.round((info.total / total) * 100));
      var color = palette[cat.id] || "#625e56";
      segs.push(
        '<div class="stacked-seg" data-filter-cat="' + cat.id + '" style="width:' + pct + "%;background:" + color + '" title="' + escapeHtml(cat.label + ": " + formatBRL(info.total)) + '"></div>'
      );
      leg.push(
        '<button type="button" class="legend-chip" data-filter-cat="' + cat.id + '">' +
          '<i class="legend-swatch" style="background:' + color + '"></i>' +
          "<span>" + escapeHtml(cat.label.split("(")[0].trim()) + " (" + formatBRL(info.total) + ")</span>" +
        "</button>"
      );
    });

    bar.innerHTML = segs.join("");
    legend.innerHTML = leg.join("");
  }

  function renderMarketFilterBar(stats) {
    var bar = document.getElementById("market-filter-bar");
    if (!bar) return;

    var pills = [
      '<button type="button" class="market-pill ' +
        (state.marketFilter === "all" ? "is-active" : "") +
        '" data-market="all">' +
        "<span>Todos os locais</span>" +
        '<span class="market-pill-sub">' + stats.buyableCount + " · " + formatBRL(stats.totalPlanned) + "</span>" +
      "</button>"
    ];

    DATA.markets.forEach(function (m) {
      var info = stats.byMarket[m.id] || { count: 0, total: 0 };
      if (info.count === 0) return;
      var active = state.marketFilter === m.id ? "is-active" : "";
      pills.push(
        '<button type="button" class="market-pill ' + active + '" data-market="' + m.id + '">' +
          "<span>" + escapeHtml(m.shortLabel) + "</span>" +
          '<span class="market-pill-sub">' + info.count + " · " + formatBRL(info.total) + "</span>" +
        "</button>"
      );
    });

    bar.innerHTML = pills.join("");
  }

  function renderShoppingKPIs(stats) {
    var cap = Number(state.budgetCaps[state.period]);
    if (!cap || cap <= 0) {
      cap = getDefaultBudgetCap(state.period, state.includeKitchen, state.includeMoveIn);
    }

    document.getElementById("hero-selected-total").textContent = formatBRL(stats.totalPlanned);
    document.getElementById("tab-badge-compras").textContent = stats.checkedCount + "/" + stats.buyableCount;

    document.getElementById("kpi-total").textContent = formatBRL(stats.totalPlanned);
    document.getElementById("kpi-total-breakdown").textContent =
      "Comida/cozinha: " + formatBRL(stats.foodTotal) + " · Mudança: " + formatBRL(stats.moveInTotal);

    document.getElementById("kpi-checked-count").textContent = stats.checkedCount + "/" + stats.buyableCount;
    document.getElementById("kpi-in-cart").textContent = formatBRL(stats.inCartTotal);

    var pct = stats.buyableCount > 0 ? Math.round((stats.checkedCount / stats.buyableCount) * 100) : 0;
    document.getElementById("kpi-cart-progress").style.width = pct + "%";

    document.getElementById("kpi-remaining").textContent = formatBRL(stats.remainingTotal);
    var remCount = Math.max(0, stats.buyableCount - stats.checkedCount);
    document.getElementById("kpi-remaining-count").textContent =
      remCount === 1 ? "1 item restante" : remCount + " itens restantes";

    var capInput = document.getElementById("input-budget-cap");
    if (document.activeElement !== capInput) {
      capInput.value = cap;
    }

    var diffCap = roundQty(cap - stats.totalPlanned);
    var statusEl = document.getElementById("kpi-budget-status");
    if (diffCap >= 0) {
      statusEl.className = "ledger-val mono status-ok";
      statusEl.textContent = "Sobra " + formatBRL(diffCap);
    } else {
      statusEl.className = "ledger-val mono status-over";
      statusEl.textContent = "Passou " + formatBRL(Math.abs(diffCap));
    }

    var diffEst = roundQty(stats.totalPlanned - stats.baselineTotal);
    var diffEl = document.getElementById("kpi-price-diff");
    if (Math.abs(diffEst) < 0.05) {
      diffEl.textContent = "Preços na média de Ji-Paraná";
    } else if (diffEst < 0) {
      diffEl.textContent = "Economia de " + formatBRL(Math.abs(diffEst)) + " vs. estimativa";
    } else {
      diffEl.textContent = "+" + formatBRL(diffEst) + " acima da estimativa inicial";
    }

    document.getElementById("sticky-count").textContent = stats.checkedCount + "/" + stats.buyableCount + " no carrinho";
    document.getElementById("sticky-in-cart").textContent = formatBRL(stats.inCartTotal);
    document.getElementById("sticky-total").textContent = formatBRL(stats.totalPlanned);

    var freshBanner = document.getElementById("banner-weekly-fresh");
    if (freshBanner) {
      freshBanner.classList.toggle("hidden", state.period === "semana");
    }
  }

  function buildItemRowHtml(item, marketMap) {
    var checked = isItemChecked(item.id);
    var pantry = isItemPantry(item.id);
    var qty = getItemQty(item);
    var unitPrice = getItemUnitPrice(item);
    var lineTotal = roundQty(qty * unitPrice);
    var edited = isItemEdited(item);
    var m = marketMap[item.market];

    var badges = [];
    if (m) {
      badges.push('<span class="mono-tag">' + escapeHtml(m.shortLabel) + "</span>");
    }
    if (pantry) {
      badges.push('<span class="mono-tag mono-tag-accent">Em casa</span>');
    } else if (item.weeklyFresh && state.period !== "semana") {
      badges.push('<span class="mono-tag">Compra semanal</span>');
    }
    if (item.isCustom) {
      badges.push('<span class="mono-tag">Extra</span>');
    }

    return (
      '<div class="shop-item ' + (checked && !pantry ? "is-checked" : "") + (pantry ? " is-pantry" : "") + '" data-item-id="' + escapeHtml(item.id) + '">' +
        '<label class="item-check-label" title="Marcar no carrinho">' +
          '<input type="checkbox" class="item-checkbox" data-action="toggle-check" data-id="' + escapeHtml(item.id) + '" ' + (checked ? "checked" : "") + (pantry ? " disabled" : "") + " />" +
        "</label>" +
        '<div class="item-main">' +
          '<div class="item-name-row">' +
            '<span class="item-name">' + escapeHtml(item.name) + "</span>" +
            '<div class="item-badges">' + badges.join("") + "</div>" +
          "</div>" +
          (item.note ? '<div class="item-note">' + escapeHtml(item.note) + "</div>" : "") +
        "</div>" +
        '<div class="item-controls">' +
          '<div class="qty-stepper">' +
            '<button type="button" class="qty-btn" data-action="qty-dec" data-id="' + escapeHtml(item.id) + '" aria-label="Diminuir quantidade">-</button>' +
            '<input type="number" class="qty-input" data-action="qty-input" data-id="' + escapeHtml(item.id) + '" min="0" step="' + (item.step || 0.5) + '" value="' + qty + '" aria-label="Quantidade de ' + escapeHtml(item.name) + '" />' +
            '<button type="button" class="qty-btn" data-action="qty-inc" data-id="' + escapeHtml(item.id) + '" aria-label="Aumentar quantidade">+</button>' +
          "</div>" +
          '<span class="unit-label">' + escapeHtml(item.unit) + "</span>" +
          '<label class="price-edit-box ' + (edited ? "is-edited" : "") + '" title="Editar preço unitário">' +
            "<span>R$</span>" +
            '<input type="number" class="price-input" data-action="price-input" data-id="' + escapeHtml(item.id) + '" min="0" step="0.10" value="' + unitPrice.toFixed(2) + '" aria-label="Preço unitário de ' + escapeHtml(item.name) + '" />' +
          "</label>" +
          '<div class="item-subtotal">' + (pantry ? "R$ 0,00" : formatBRL(lineTotal)) + "</div>" +
          '<button type="button" class="btn-icon ' + (pantry ? "is-pantry-active" : "") + '" data-action="toggle-pantry" data-id="' + escapeHtml(item.id) + '" title="Já tenho em casa">' + (pantry ? "Na lista" : "Em casa") + "</button>" +
          (edited && !item.isCustom
            ? '<button type="button" class="btn-icon" data-action="reset-item" data-id="' + escapeHtml(item.id) + '" title="Restaurar padrão">Reset</button>'
            : "") +
          (item.isCustom
            ? '<button type="button" class="btn-icon" data-action="delete-custom" data-id="' + escapeHtml(item.id) + '" title="Remover item">×</button>'
            : "") +
        "</div>" +
      "</div>"
    );
  }

  function renderShoppingItems() {
    var container = document.getElementById("shopping-list-container");
    if (!container) return;

    var marketMap = getMarketMap();
    var query = state.searchQuery.trim().toLowerCase();
    var activeItems = getActivePeriodItems().filter(function (item) {
      if (state.marketFilter !== "all" && item.market !== state.marketFilter) return false;
      if (state.categoryFilter !== "all" && item.category !== state.categoryFilter) return false;
      var checked = isItemChecked(item.id);
      var pantry = isItemPantry(item.id);
      if (state.statusFilter === "pending" && (checked || pantry)) return false;
      if (state.statusFilter === "checked" && (!checked || pantry)) return false;
      if (state.statusFilter === "pantry" && !pantry) return false;
      if (query) {
        var hay = (item.name + " " + (item.note || "")).toLowerCase();
        if (hay.indexOf(query) === -1) return false;
      }
      return true;
    });

    if (activeItems.length === 0) {
      container.innerHTML =
        '<div class="empty-state">' +
        "<strong>Nenhum item encontrado com esses filtros.</strong>" +
        "<p>Ajuste os filtros acima ou adicione um novo item.</p>" +
        "</div>";
      return;
    }

    var html = [];

    if (state.sortBy === "market") {
      DATA.markets.forEach(function (m) {
        var items = activeItems.filter(function (i) {
          return i.market === m.id;
        });
        if (items.length === 0) return;
        if (state.moveCheckedToBottom) {
          items.sort(function (a, b) {
            return Number(isItemChecked(a.id) || isItemPantry(a.id)) - Number(isItemChecked(b.id) || isItemPantry(b.id));
          });
        }
        var sub = 0;
        var chk = 0;
        items.forEach(function (it) {
          if (!isItemPantry(it.id)) sub += roundQty(getItemQty(it) * getItemUnitPrice(it));
          if (isItemChecked(it.id)) chk += 1;
        });
        html.push(
          '<article class="category-card">' +
            '<header class="category-header">' +
              '<div class="category-title">' + escapeHtml(m.label) + "</div>" +
              '<div class="category-meta"><span>' + chk + "/" + items.length + ' no carrinho</span><strong class="mono accent-text">' + formatBRL(sub) + "</strong></div>" +
            "</header>" +
            '<div class="category-items">' +
              items.map(function (it) { return buildItemRowHtml(it, marketMap); }).join("") +
            "</div>" +
          "</article>"
        );
      });
    } else if (state.sortBy === "price_desc" || state.sortBy === "price_asc") {
      var sorted = activeItems.slice().sort(function (a, b) {
        var ta = isItemPantry(a.id) ? 0 : getItemQty(a) * getItemUnitPrice(a);
        var tb = isItemPantry(b.id) ? 0 : getItemQty(b) * getItemUnitPrice(b);
        return state.sortBy === "price_desc" ? tb - ta : ta - tb;
      });
      var totalS = 0;
      sorted.forEach(function (it) {
        if (!isItemPantry(it.id)) totalS += roundQty(getItemQty(it) * getItemUnitPrice(it));
      });
      html.push(
        '<article class="category-card">' +
          '<header class="category-header">' +
            '<div class="category-title">' + (state.sortBy === "price_desc" ? "Maior valor primeiro" : "Menor valor primeiro") + "</div>" +
            '<div class="category-meta"><span>' + sorted.length + ' itens</span><strong class="mono accent-text">' + formatBRL(totalS) + "</strong></div>" +
          "</header>" +
          '<div class="category-items">' +
            sorted.map(function (it) { return buildItemRowHtml(it, marketMap); }).join("") +
          "</div>" +
        "</article>"
      );
    } else {
      DATA.categories.forEach(function (cat) {
        if (!isCategoryActive(cat.id)) return;
        var items = activeItems.filter(function (i) {
          return i.category === cat.id;
        });
        if (items.length === 0) return;

        if (state.moveCheckedToBottom) {
          items.sort(function (a, b) {
            return Number(isItemChecked(a.id) || isItemPantry(a.id)) - Number(isItemChecked(b.id) || isItemPantry(b.id));
          });
        }

        var catSubtotal = 0;
        var catChecked = 0;
        items.forEach(function (item) {
          if (!isItemPantry(item.id)) {
            catSubtotal += roundQty(getItemQty(item) * getItemUnitPrice(item));
          }
          if (isItemChecked(item.id)) catChecked += 1;
        });

        html.push(
          '<article class="category-card">' +
            '<header class="category-header">' +
              '<div class="category-title">' + escapeHtml(cat.label) + "</div>" +
              '<div class="category-meta"><span>' + catChecked + "/" + items.length + ' no carrinho</span><strong class="mono accent-text">' + formatBRL(catSubtotal) + "</strong></div>" +
            "</header>" +
            '<div class="category-items">' +
              items.map(function (it) { return buildItemRowHtml(it, marketMap); }).join("") +
            "</div>" +
          "</article>"
        );
      });
    }

    container.innerHTML = html.join("");
  }

  function renderPurchaseHistory() {
    var listEl = document.getElementById("purchase-history-list");
    var totalEl = document.getElementById("history-month-total");
    if (!listEl || !totalEl) return;

    var sum = 0;
    state.purchaseHistory.forEach(function (h) {
      sum += Number(h.amount) || 0;
    });
    totalEl.textContent = "Acumulado: " + formatBRL(sum);

    if (state.purchaseHistory.length === 0) {
      listEl.innerHTML = '<div class="item-note">Nenhuma compra registrada ainda.</div>';
      return;
    }

    listEl.innerHTML = state.purchaseHistory
      .slice()
      .reverse()
      .map(function (h) {
        return (
          '<div class="history-row">' +
            "<div><strong>" + escapeHtml(h.label) + "</strong> <span class=\"item-note\">· " + escapeHtml(h.date) + " (" + h.itemsCount + " itens)</span></div>" +
            '<div class="history-row-right">' +
              '<strong class="mono accent-text">' + formatBRL(h.amount) + "</strong>" +
              '<button type="button" class="btn-icon" data-del-history="' + escapeHtml(h.id) + '" title="Remover registro">×</button>' +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderShoppingTab() {
    renderPeriodSegmented();
    renderCategorySelect();
    document.getElementById("toggle-kitchen").checked = state.includeKitchen;
    document.getElementById("toggle-movein").checked = state.includeMoveIn;
    document.getElementById("toggle-move-checked").checked = state.moveCheckedToBottom;
    document.getElementById("input-search").value = state.searchQuery;
    document.getElementById("select-status").value = state.statusFilter;
    document.getElementById("select-sort").value = state.sortBy;

    var stats = computeShoppingStats();
    renderShoppingKPIs(stats);
    renderBudgetBreakdown(stats);
    renderMarketFilterBar(stats);
    renderShoppingItems();
    renderPurchaseHistory();
  }

  // dieta e receitas
  function renderProfiles() {
    var grid = document.getElementById("profiles-grid");
    if (!grid) return;

    var doneMeals = Object.keys(state.mealsDoneToday).filter(function (k) {
      return state.mealsDoneToday[k];
    }).length;
    var mealPct = Math.round((doneMeals / 4) * 100);
    var circumference = 2 * Math.PI * 23;
    var dashOffset = circumference - (mealPct / 100) * circumference;

    var cards = ["ele", "ela"].map(function (key) {
      var p = DATA.profiles[key];
      var currentWeight = Number(state.weightsKg[key]) || p.initialWeightKg;
      var targetWeight = Number(state.targetWeightsKg[key]) || p.targetWeightKg;
      var waterTarget = Math.round(currentWeight * (key === "ele" ? 37.5 : 40));
      var currentWater = Number(state.waterMl[key]) || 0;
      var waterPct = Math.min(100, Math.round((currentWater / waterTarget) * 100));

      var pPct = Math.min(100, Math.round((p.macros.protein * 4 * 100) / p.targetKcal));
      var cPct = Math.min(100, Math.round((p.macros.carbs * 4 * 100) / p.targetKcal));
      var fPct = Math.min(100, Math.round((p.macros.fat * 9 * 100) / p.targetKcal));

      return (
        '<article class="profile-card">' +
          '<div class="profile-head">' +
            '<div class="profile-title-block">' +
              '<div class="ring-wrap" title="Refeições concluídas hoje">' +
                '<svg viewBox="0 0 56 56">' +
                  '<circle cx="28" cy="28" r="23" fill="none" stroke="var(--border)" stroke-width="4"></circle>' +
                  '<circle cx="28" cy="28" r="23" fill="none" stroke="var(--accent)" stroke-width="4" stroke-dasharray="' + circumference.toFixed(1) + '" stroke-dashoffset="' + dashOffset.toFixed(1) + '"></circle>' +
                "</svg>" +
                '<div class="ring-center mono">' + doneMeals + "/4</div>" +
              "</div>" +
              "<div>" +
                '<h2 class="profile-name">' + escapeHtml(p.name) + "</h2>" +
                '<div class="profile-goal">' + escapeHtml(p.goalTitle) + " · " + (p.heightCm / 100).toFixed(2).replace(".", ",") + "m · " + p.age + " anos</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="weight-editors-row">' +
            '<label class="weight-pill-editor">' +
              "<span>Atual</span>" +
              '<input type="number" step="0.5" min="35" max="250" data-weight-profile="' + key + '" value="' + currentWeight + '" />' +
              "<span>kg</span>" +
            "</label>" +
            '<label class="weight-pill-editor">' +
              "<span>Meta</span>" +
              '<input type="number" step="0.5" min="35" max="250" data-target-weight="' + key + '" value="' + targetWeight + '" />' +
              "<span>kg</span>" +
            "</label>" +
            '<span class="mono-tag mono-tag-accent">' + p.targetKcal + " kcal/dia</span>" +
            '<span class="mono-tag">' + escapeHtml(p.deficitOrBalance) + "</span>" +
          "</div>" +
          '<div class="macros-row">' +
            '<div class="macro-box"><span>Proteína</span><strong>' + p.macros.protein + 'g</strong><div class="macro-bar"><i style="width:' + Math.min(100, pPct * 2) + '%"></i></div></div>' +
            '<div class="macro-box"><span>Carboidrato</span><strong>' + p.macros.carbs + 'g</strong><div class="macro-bar"><i style="width:' + Math.min(100, cPct * 1.4) + '%"></i></div></div>' +
            '<div class="macro-box"><span>Gorduras</span><strong>' + p.macros.fat + 'g</strong><div class="macro-bar"><i style="width:' + Math.min(100, fPct * 2.5) + '%"></i></div></div>' +
          "</div>" +
          '<div class="water-box">' +
            '<div class="water-top">' +
              "<span>Água hoje (" + (waterTarget / 1000).toFixed(2).replace(".", ",") + " L meta)</span>" +
              '<span class="mono">' + (currentWater / 1000).toFixed(2).replace(".", ",") + " L (" + waterPct + "%)" + (waterPct >= 100 ? " · meta batida" : "") + "</span>" +
            "</div>" +
            '<div class="water-track"><div class="water-fill" style="width:' + waterPct + '%"></div></div>' +
            '<div class="water-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-water-add="' + key + '" data-ml="250">+250 ml</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-water-add="' + key + '" data-ml="500">+500 ml</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-water-add="' + key + '" data-ml="-250">-250 ml</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-water-reset="' + key + '">Zerar</button>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    });

    grid.innerHTML = cards.join("");
  }

  function renderMeals() {
    var container = document.getElementById("meals-container");
    if (!container) return;

    var doneCount = 0;
    var eleDayKcal = 0;
    var eleDayP = 0;
    var elaDayKcal = 0;
    var elaDayP = 0;

    var cards = DATA.meals.map(function (meal) {
      var selectedOptId = state.selectedMealOptions[meal.id] || meal.options[0].id;
      var opt = meal.options.find(function (o) {
        return o.id === selectedOptId;
      }) || meal.options[0];

      eleDayKcal += opt.ele.kcal;
      eleDayP += opt.ele.protein;
      elaDayKcal += opt.ela.kcal;
      elaDayP += opt.ela.protein;

      var isDone = Boolean(state.mealsDoneToday[meal.id]);
      if (isDone) doneCount += 1;

      var optionPills = meal.options
        .map(function (o) {
          var active = o.id === opt.id ? "is-active" : "";
          return (
            '<button type="button" class="opt-pill ' + active + '" data-meal-id="' + meal.id + '" data-opt-id="' + o.id + '">' +
            escapeHtml(o.label) +
            "</button>"
          );
        })
        .join("");

      var weightKey = state.dietWeightMode === "raw" ? "raw" : "cooked";

      function applyBeanModeLine(line, personKey) {
        if (state.beanMode === "sem_feijao") return line;
        var legLabel = state.beanMode === "lentilha" ? "lentilha" : "feijão";
        if (meal.id === "almoco") {
          if (weightKey === "raw") {
            if (/arroz cru/i.test(line)) {
              return personKey === "ele" ? "~75g arroz cru + ~35g " + legLabel + " cru" : "~60g arroz cru + ~30g " + legLabel + " cru";
            }
            if (/235g|150g/.test(line) && /cru/i.test(line)) {
              return personKey === "ele"
                ? line.replace(/~235g/, "~210g")
                : line.replace(/~150g/, "~130g");
            }
          } else {
            if (/arroz cozido/i.test(line)) {
              return personKey === "ele"
                ? "200g arroz cozido + 120g " + legLabel + " cozida"
                : "160g arroz cozido + 100g " + legLabel + " cozida";
            }
            if (/180g|115g/.test(line)) {
              return personKey === "ele"
                ? line.replace(/180g/, "160g")
                : line.replace(/115g/, "100g");
            }
          }
        }
        if (meal.id === "jantar" && opt.id === "jantar_arroz") {
          if (weightKey === "raw") {
            if (/arroz cru/i.test(line)) {
              return personKey === "ele" ? "~68g arroz cru + ~30g " + legLabel + " cru" : "~56g arroz cru + ~24g " + legLabel + " cru";
            }
            if (/220g|140g/.test(line) && /cru/i.test(line)) {
              return personKey === "ele"
                ? line.replace(/~220g/, "~200g")
                : line.replace(/~140g/, "~120g");
            }
          } else {
            if (/arroz cozido/i.test(line)) {
              return personKey === "ele"
                ? "180g arroz cozido + 100g " + legLabel + " cozida"
                : "150g arroz cozido + 80g " + legLabel + " cozida";
            }
            if (/170g|105g/.test(line)) {
              return personKey === "ele"
                ? line.replace(/170g/, "150g")
                : line.replace(/105g/, "90g");
            }
          }
        }
        return line;
      }

      function buildPortionBox(personKey, label) {
        var data = opt[personKey];
        var listHtml = data[weightKey]
          .map(function (line) {
            return "<li>" + escapeHtml(applyBeanModeLine(line, personKey)) + "</li>";
          })
          .join("");
        return (
          '<div class="portion-box">' +
            '<div class="portion-box-head">' +
              "<span>" + label + "</span>" +
              '<span class="mono accent-text">' + data.kcal + " kcal · " + data.protein + "g P</span>" +
            "</div>" +
            "<ul>" + listHtml + "</ul>" +
          "</div>"
        );
      }

      var boxes = [];
      if (state.dietView === "both" || state.dietView === "ele") {
        boxes.push(buildPortionBox("ele", "Porção DELE"));
      }
      if (state.dietView === "both" || state.dietView === "ela") {
        boxes.push(buildPortionBox("ela", "Porção da Lua"));
      }

      return (
        '<article class="meal-card ' + (isDone ? "is-done" : "") + '">' +
          '<div class="meal-head">' +
            "<div>" +
              '<div class="meal-meta mono">' + escapeHtml(meal.timeLabel) + " · " + escapeHtml(meal.prepTime) + "</div>" +
              '<h3 class="meal-title">' + escapeHtml(meal.title) + "</h3>" +
            "</div>" +
            '<button type="button" class="btn ' + (isDone ? "btn-primary" : "btn-ghost") + ' btn-sm" data-toggle-meal="' + meal.id + '">' +
              (isDone ? "Concluída" : "Marcar feita") +
            "</button>" +
          "</div>" +
          '<div class="meal-options-pills">' + optionPills + "</div>" +
          '<div class="meal-portions-grid ' + (state.dietView !== "both" ? "single-col" : "") + '">' +
            boxes.join("") +
          "</div>" +
          '<div class="meal-tip">' + escapeHtml(meal.tip) + "</div>" +
        "</article>"
      );
    });

    container.innerHTML = cards.join("");

    document.getElementById("tab-badge-dieta").textContent = doneCount + "/4";
    document.getElementById("diet-today-summary").textContent =
      "Hoje: " + doneCount + "/4 · Ele " + eleDayKcal + " kcal (" + eleDayP + "g P) | Lua " + elaDayKcal + " kcal (" + elaDayP + "g P)";

    document.querySelectorAll("#diet-view-segmented .seg-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-view") === state.dietView);
    });
    document.querySelectorAll("#diet-weight-segmented .seg-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-weight") === state.dietWeightMode);
    });
    document.querySelectorAll("#diet-bean-segmented .seg-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-bean") === state.beanMode);
    });
  }

  function renderRecipes() {
    var grid = document.getElementById("recipes-grid");
    if (!grid) return;

    grid.innerHTML = DATA.recipes
      .map(function (r, idx) {
        var open = Boolean(state.openRecipes[r.id]);
        var num = String(idx + 1).padStart(2, "0");
        return (
          '<article class="recipe-row" data-recipe-id="' + r.id + '">' +
            '<div class="recipe-top">' +
              '<div class="recipe-title-wrap">' +
                '<span class="recipe-num mono">' + num + "</span>" +
                '<h4 class="recipe-title">' + escapeHtml(r.title) + "</h4>" +
              "</div>" +
              '<div class="item-badges">' +
                '<span class="mono-tag">' + escapeHtml(r.tag) + "</span>" +
                '<span class="mono-tag">' + escapeHtml(r.time) + "</span>" +
              "</div>" +
            "</div>" +
            '<div class="recipe-ing">' + escapeHtml(r.ingredients) + "</div>" +
            (open ? '<div class="recipe-steps"><strong>Preparo:</strong> ' + escapeHtml(r.steps) + "</div>" : "") +
          "</article>"
        );
      })
      .join("");
  }

  function renderDietTab() {
    renderProfiles();
    renderMeals();
    renderRecipes();
  }

  // semana e peso
  function renderWeightChart() {
    var wrap = document.getElementById("weight-chart-wrap");
    if (!wrap) return;

    var eleLogs = state.weightLog
      .filter(function (w) { return w.person === "ele"; })
      .sort(function (a, b) { return a.date.localeCompare(b.date); });
    var elaLogs = state.weightLog
      .filter(function (w) { return w.person === "ela"; })
      .sort(function (a, b) { return a.date.localeCompare(b.date); });

    if (eleLogs.length === 0 && elaLogs.length === 0) {
      wrap.innerHTML = '<div class="item-note">Adicione pesagens ao lado para visualizar o gráfico.</div>';
      return;
    }

    var w = 520;
    var h = 185;
    var padX = 40;
    var padY = 22;
    var allDatesMap = {};
    eleLogs.concat(elaLogs).forEach(function (l) {
      allDatesMap[l.date] = true;
    });
    var dates = Object.keys(allDatesMap).sort();

    function buildSeriesSvg(logs, color, minV, maxV) {
      if (logs.length === 0) return "";
      var span = Math.max(2, maxV - minV);
      var pts = logs.map(function (l) {
        var idx = dates.indexOf(l.date);
        var x = dates.length <= 1 ? w / 2 : padX + (idx / (dates.length - 1)) * (w - padX * 2);
        var y = h - padY - ((l.weight - minV) / span) * (h - padY * 2);
        return { x: x, y: y, w: l.weight };
      });
      var path = pts.map(function (p, i) { return (i === 0 ? "M" : "L") + p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
      var circles = pts
        .map(function (p) {
          return (
            '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="' + color + '"></circle>' +
            '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 8).toFixed(1) + '" text-anchor="middle" font-size="11" font-family="IBM Plex Mono, monospace" fill="currentColor">' + p.w + "kg</text>"
          );
        })
        .join("");
      return (
        (pts.length > 1 ? '<path d="' + path + '" fill="none" stroke="' + color + '" stroke-width="2"></path>' : "") +
        circles
      );
    }

    var eleVals = eleLogs.map(function (l) { return l.weight; });
    var elaVals = elaLogs.map(function (l) { return l.weight; });
    var eleMin = eleVals.length ? Math.min.apply(null, eleVals) - 2 : 95;
    var eleMax = eleVals.length ? Math.max.apply(null, eleVals) + 2 : 125;
    var elaMin = elaVals.length ? Math.min.apply(null, elaVals) - 2 : 58;
    var elaMax = elaVals.length ? Math.max.apply(null, elaVals) + 2 : 66;

    var gridLines = [0.25, 0.5, 0.75]
      .map(function (f) {
        var y = padY + f * (h - padY * 2);
        return '<line x1="' + padX + '" y1="' + y + '" x2="' + (w - padX) + '" y2="' + y + '" stroke="var(--border)" stroke-dasharray="4 4"></line>';
      })
      .join("");

    var dateLabels = dates
      .map(function (d, idx) {
        var x = dates.length <= 1 ? w / 2 : padX + (idx / (dates.length - 1)) * (w - padX * 2);
        var parts = d.split("-");
        return '<text x="' + x.toFixed(1) + '" y="' + (h - 4) + '" text-anchor="middle" font-size="10.5" font-family="IBM Plex Mono, monospace" fill="var(--text-muted)">' + parts[2] + "/" + parts[1] + "</text>";
      })
      .join("");

    wrap.innerHTML =
      '<svg viewBox="0 0 ' + w + " " + h + '" width="100%" height="185" style="color:var(--text);display:block">' +
      gridLines +
      buildSeriesSvg(eleLogs, "var(--text)", eleMin, eleMax) +
      buildSeriesSvg(elaLogs, "var(--accent)", elaMin, elaMax) +
      dateLabels +
      "</svg>";
  }

  function renderWeightLog() {
    var list = document.getElementById("weight-log-list");
    if (!list) return;
    var items = state.weightLog
      .slice()
      .sort(function (a, b) { return b.date.localeCompare(a.date); });
    list.innerHTML = items
      .map(function (w) {
        var who = w.person === "ele" ? "Ele" : "Lua";
        return (
          '<div class="weight-log-item">' +
            "<span><strong>" + who + "</strong> · " + escapeHtml(w.date) + "</span>" +
            '<div class="history-row-right">' +
              '<strong class="mono">' + Number(w.weight).toFixed(1) + " kg</strong>" +
              '<button type="button" class="btn-icon" data-del-weight="' + escapeHtml(w.id) + '" title="Excluir">×</button>' +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderWeeklyPlan() {
    var grid = document.getElementById("weekly-plan-grid");
    if (!grid) return;

    var jsDay = new Date().getDay();
    var mapIdx = jsDay === 0 ? 6 : jsDay - 1;

    grid.innerHTML = state.weeklyPlan
      .map(function (d, idx) {
        var isToday = idx === mapIdx;
        var lunchOpts = DATA.weeklyMealOptions
          .map(function (opt) {
            return '<option value="' + escapeHtml(opt) + '" ' + (opt === d.lunch ? "selected" : "") + ">" + escapeHtml(opt) + "</option>";
          })
          .join("");
        var dinnerOpts = DATA.weeklyMealOptions
          .map(function (opt) {
            return '<option value="' + escapeHtml(opt) + '" ' + (opt === d.dinner ? "selected" : "") + ">" + escapeHtml(opt) + "</option>";
          })
          .join("");

        return (
          '<div class="week-day-card ' + (isToday ? "is-today" : "") + '">' +
            '<div class="week-day-title">' +
              "<span>" + escapeHtml(d.dayName) + "</span>" +
              (isToday ? '<span class="mono-tag mono-tag-accent">Hoje</span>' : "") +
            "</div>" +
            '<div class="week-day-field">' +
              "<label>Almoço</label>" +
              '<select data-week-idx="' + idx + '" data-week-slot="lunch">' + lunchOpts + "</select>" +
            "</div>" +
            '<div class="week-day-field">' +
              "<label>Jantar</label>" +
              '<select data-week-idx="' + idx + '" data-week-slot="dinner">' + dinnerOpts + "</select>" +
            "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderSemanaTab() {
    document.getElementById("streak-days-count").textContent =
      state.streakDays + (state.streakDays === 1 ? " dia" : " dias");
    var dateInp = document.getElementById("weight-date");
    if (dateInp && !dateInp.value) {
      dateInp.value = getTodayISO();
    }
    renderWeightChart();
    renderWeightLog();
    renderWeeklyPlan();
  }

  // marmitas e cronometro
  var timerSeconds = 20 * 60;
  var timerInterval = null;

  function formatTimer(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function playTimerBeep() {
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      var ctx = new Ctx();
      [0, 0.25, 0.5].forEach(function (delay) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.2);
      });
    } catch (e) {
      // ignora se audio estiver bloqueado
    }
  }

  function updateTimerDisplay() {
    var el = document.getElementById("kitchen-timer-display");
    if (el) el.textContent = formatTimer(timerSeconds);
    var toggleBtn = document.getElementById("btn-timer-toggle");
    if (toggleBtn) toggleBtn.textContent = timerInterval ? "Pausar" : "Iniciar";
  }

  function renderMealPrepTab() {
    var days = state.prepDays;
    document.querySelectorAll("#prep-days-segmented .seg-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-days")) === days);
    });

    var totalPotes = days * 4;
    var isNoBean = state.beanMode === "sem_feijao";
    var rawMeatKg = roundQty(days * (isNoBean ? 0.75 : 0.66));
    var rawRiceKg = roundQty(days * (isNoBean ? 0.34 : 0.25));
    var rawBeansKg = roundQty(days * 0.12);
    var rawVeggiesKg = roundQty(days * 0.65);

    var beanStatHtml = isNoBean
      ? '<div class="prep-stat"><span>Mandioca / macarrão</span><strong>' + roundQty(days * 0.5).toFixed(1).replace(".", ",") + ' kg</strong><small>Alternativa para os jantares</small></div>'
      : '<div class="prep-stat"><span>' + (state.beanMode === "lentilha" ? "Lentilha crua" : "Feijão cru") + '</span><strong>' + rawBeansKg.toFixed(2).replace(".", ",") + ' kg</strong><small>Rende ~' + roundQty(rawBeansKg * 3.1).toFixed(1).replace(".", ",") + " kg cozido</small></div>";

    var calcGrid = document.getElementById("prep-calc-grid");
    if (calcGrid) {
      calcGrid.innerHTML =
        '<div class="prep-stat"><span>Total de marmitas</span><strong>' + totalPotes + ' potes</strong><small>' + (days * 2) + " dele + " + (days * 2) + " da Lua</small></div>" +
        '<div class="prep-stat"><span>Carnes / frango cru</span><strong>' + rawMeatKg.toFixed(1).replace(".", ",") + ' kg</strong><small>' + roundQty(rawMeatKg * 0.6).toFixed(1).replace(".", ",") + " kg frango + " + roundQty(rawMeatKg * 0.4).toFixed(1).replace(".", ",") + " kg acém/lombo</small></div>" +
        '<div class="prep-stat"><span>Arroz cru</span><strong>' + rawRiceKg.toFixed(2).replace(".", ",") + ' kg</strong><small>Rende ~' + roundQty(rawRiceKg * 2.75).toFixed(1).replace(".", ",") + " kg cozido</small></div>" +
        beanStatHtml +
        '<div class="prep-stat"><span>Legumes e raízes</span><strong>' + rawVeggiesKg.toFixed(1).replace(".", ",") + ' kg</strong><small>Repolho, cenoura, abóbora, mandioca</small></div>';
    }

    var scaleEl = document.getElementById("scale-labels-grid");
    if (scaleEl) {
      var eleAlmoco = state.beanMode === "sem_feijao"
        ? "260g arroz + <strong>180g carne/frango</strong> + 150g legumes (sem feijão)"
        : state.beanMode === "lentilha"
          ? "200g arroz + 120g lentilha + <strong>160g carne/frango</strong> + 150g legumes"
          : "200g arroz + 120g feijão + <strong>160g carne/frango</strong> + 150g legumes";
      var eleJantar = state.beanMode === "sem_feijao"
        ? "230g arroz <em>(ou 280g mandioca / 230g macarrão)</em> + <strong>170g carne/frango</strong> + 150g legumes"
        : state.beanMode === "lentilha"
          ? "180g arroz + 100g lentilha <em>(ou 220g mandioca / 180g macarrão)</em> + <strong>150g carne/frango</strong> + 150g legumes"
          : "180g arroz + 100g feijão <em>(ou 220g mandioca / 180g macarrão)</em> + <strong>150g carne/frango</strong> + 150g legumes";
      var elaAlmoco = state.beanMode === "sem_feijao"
        ? "160g arroz + <strong>110g carne/frango</strong> + 120g legumes (sem feijão)"
        : state.beanMode === "lentilha"
          ? "130g arroz + 80g lentilha + <strong>100g carne/frango</strong> + 120g legumes"
          : "130g arroz + 80g feijão + <strong>100g carne/frango</strong> + 120g legumes";
      var elaJantar = state.beanMode === "sem_feijao"
        ? "150g arroz <em>(ou 180g mandioca / 160g macarrão)</em> + <strong>105g carne/frango</strong> + 120g legumes"
        : state.beanMode === "lentilha"
          ? "125g arroz + 75g lentilha <em>(ou 150g mandioca / 135g macarrão)</em> + <strong>90g carne/frango</strong> + 120g legumes"
          : "125g arroz + 75g feijão <em>(ou 150g mandioca / 135g macarrão)</em> + <strong>90g carne/frango</strong> + 120g legumes";

      scaleEl.innerHTML =
        '<div class="scale-box">' +
          '<div class="scale-box-head"><strong>Potes DELE</strong><span class="mono-tag">Maior proteína</span></div>' +
          "<ul><li><strong>Almoço:</strong> " + eleAlmoco + "</li><li><strong>Jantar:</strong> " + eleJantar + "</li></ul>" +
        "</div>" +
        '<div class="scale-box">' +
          '<div class="scale-box-head"><strong>Potes da Lua</strong><span class="mono-tag">Resistência</span></div>' +
          "<ul><li><strong>Almoço:</strong> " + elaAlmoco + "</li><li><strong>Jantar:</strong> " + elaJantar + "</li></ul>" +
        "</div>";
    }

    var fridgePotes = Math.min(totalPotes, 8);
    var freezerPotes = Math.max(0, totalPotes - fridgePotes);
    var storageEl = document.getElementById("storage-split-grid");
    if (storageEl) {
      storageEl.innerHTML =
        '<div class="storage-box"><span>Geladeira (segunda e terça)</span><strong>' + fridgePotes + ' potes</strong><small>Prontas para aquecer nos 2 primeiros dias</small></div>' +
        '<div class="storage-box"><span>Freezer (restante)</span><strong>' + freezerPotes + ' potes</strong><small>Mantém textura e sabor por até 30 dias</small></div>';
    }

    var stepsEl = document.getElementById("prep-steps-list");
    if (stepsEl) {
      stepsEl.innerHTML = DATA.mealPrepSteps
        .map(function (st) {
          var done = Boolean(state.prepStepsDone[st.id]);
          return (
            '<label class="prep-step-item ' + (done ? "is-done" : "") + '">' +
              '<input type="checkbox" data-prep-step="' + st.id + '" ' + (done ? "checked" : "") + " />" +
              "<div>" +
                '<div class="prep-step-time">' + escapeHtml(st.time) + "</div>" +
                '<div class="prep-step-title">' + escapeHtml(st.title) + "</div>" +
                '<div class="prep-step-desc">' + escapeHtml(st.desc) + "</div>" +
              "</div>" +
            "</label>"
          );
        })
        .join("");
    }
    updateTimerDisplay();
  }

  // mercados
  function renderMarketsTab() {
    var todayCard = document.getElementById("today-jiparana-card");
    if (todayCard && DATA.jiparanaDayTips) {
      var idx = new Date().getDay();
      var tip = DATA.jiparanaDayTips[idx] || DATA.jiparanaDayTips[0];
      todayCard.innerHTML =
        '<div class="item-badges"><span class="mono-tag mono-tag-accent">Hoje (' + escapeHtml(tip.day) + ')</span><span class="mono-tag">' + escapeHtml(tip.badge) + "</span></div>" +
        "<h3>Indicação para o dia</h3>" +
        "<p>" + escapeHtml(tip.text) + "</p>";
    }

    var grid = document.getElementById("markets-directory-grid");
    if (!grid) return;

    var stats = computeShoppingStats();

    grid.innerHTML = DATA.marketsDirectory
      .map(function (dir) {
        var info = stats.byMarket[dir.id] || { count: 0, total: 0 };
        var locHtml = dir.locations
          .map(function (l) {
            return "<li>" + escapeHtml(l) + "</li>";
          })
          .join("");

        var linksHtml = (dir.links || [])
          .map(function (lk) {
            return (
              '<a class="btn btn-outline btn-sm market-link" href="' + escapeHtml(lk.url) + '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(lk.label) +
              "</a>"
            );
          })
          .join("");

        return (
          '<article class="market-dir-card">' +
            '<div class="item-badges">' +
              '<span class="mono-tag mono-tag-accent">' + escapeHtml(dir.badge) + "</span>" +
              '<span class="mono-tag">' + escapeHtml(dir.bestDays) + "</span>" +
            "</div>" +
            "<h3>" + escapeHtml(dir.title) + "</h3>" +
            '<ul class="market-dir-list">' + locHtml + "</ul>" +
            '<div class="market-dir-strategy">' + escapeHtml(dir.strategy) + "</div>" +
            '<div class="market-dir-actions">' +
              '<button type="button" class="btn btn-primary btn-sm" data-goto-market="' + dir.id + '">' +
                "Ver " + info.count + " itens (" + formatBRL(info.total) + ")" +
              "</button>" +
              linksHtml +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  // exportacao e modais
  function buildWhatsAppText() {
    var periodObj = DATA.periods.find(function (p) {
      return p.id === state.period;
    }) || DATA.periods[1];
    var activeItems = getActivePeriodItems().filter(function (i) {
      return !isItemPantry(i.id);
    });
    var stats = computeShoppingStats();
    var lines = [
      "*LISTA DE COMPRAS - JI-PARANA*",
      "Período: " + periodObj.label + " (" + periodObj.sublabel + ")",
      "Total estimado: " + formatBRL(stats.totalPlanned) + " (Comida: " + formatBRL(stats.foodTotal) + " | Mudança: " + formatBRL(stats.moveInTotal) + ")",
      ""
    ];

    DATA.markets.forEach(function (m) {
      var mItems = activeItems.filter(function (i) {
        return i.market === m.id;
      });
      if (mItems.length === 0) return;

      var mTotal = 0;
      mItems.forEach(function (i) {
        mTotal += roundQty(getItemQty(i) * getItemUnitPrice(i));
      });

      lines.push("*" + m.label + " (" + formatBRL(mTotal) + ")*");
      mItems.forEach(function (i) {
        var check = isItemChecked(i.id) ? "[x]" : "[ ]";
        var q = getItemQty(i);
        var sub = roundQty(q * getItemUnitPrice(i));
        lines.push(check + " " + q + " " + i.unit + " - " + i.name + " (" + formatBRL(sub) + ")");
      });
      lines.push("");
    });

    return lines.join("\n");
  }

  function copyWhatsAppList() {
    var text = buildWhatsAppText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(function () {
          showToast("Lista copiada para a área de transferência.");
        })
        .catch(function () {
          fallbackCopy(text);
        });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Lista copiada.");
    } catch (e) {
      showToast("Não foi possível copiar automaticamente.");
    }
    ta.remove();
  }

  function exportBackupJson() {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "backup-dieta-jiparana-" + getTodayISO() + ".json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Backup exportado.");
  }

  function updateCompareModal() {
    var aQty = parseFloat(document.getElementById("cmp-a-qty").value) || 0;
    var aPrice = parseFloat(document.getElementById("cmp-a-price").value) || 0;
    var bQty = parseFloat(document.getElementById("cmp-b-qty").value) || 0;
    var bPrice = parseFloat(document.getElementById("cmp-b-price").value) || 0;

    var resA = aQty > 0 ? (aPrice / aQty) * 1000 : 0;
    var resB = bQty > 0 ? (bPrice / bQty) * 1000 : 0;

    document.getElementById("cmp-a-res").textContent = formatBRL(resA) + " / kg (ou L)";
    document.getElementById("cmp-b-res").textContent = formatBRL(resB) + " / kg (ou L)";

    var boxes = document.querySelectorAll(".compare-box");
    boxes[0].classList.remove("is-winner");
    boxes[1].classList.remove("is-winner");

    var verdictEl = document.getElementById("cmp-verdict");
    if (resA <= 0 || resB <= 0) {
      verdictEl.textContent = "Preencha peso/volume e preço das duas opções.";
      return;
    }

    if (Math.abs(resA - resB) < 0.01) {
      verdictEl.textContent = "Empate: as duas opções custam o mesmo por kg ou litro.";
    } else if (resA < resB) {
      boxes[0].classList.add("is-winner");
      var pctA = Math.round(((resB - resA) / resB) * 100);
      verdictEl.textContent = "Opção A compensa mais: " + pctA + "% mais barata (" + formatBRL(resB - resA) + " a menos por kg/L).";
    } else {
      boxes[1].classList.add("is-winner");
      var pctB = Math.round(((resA - resB) / resA) * 100);
      verdictEl.textContent = "Opção B compensa mais: " + pctB + "% mais barata (" + formatBRL(resA - resB) + " a menos por kg/L).";
    }
  }

  function openAddModal() {
    var modal = document.getElementById("modal-add-item");
    var catSelect = document.getElementById("new-item-category");
    var mktSelect = document.getElementById("new-item-market");

    catSelect.innerHTML = DATA.categories
      .map(function (c) {
        return '<option value="' + c.id + '">' + escapeHtml(c.label) + "</option>";
      })
      .join("");

    mktSelect.innerHTML = DATA.markets
      .map(function (m) {
        return '<option value="' + m.id + '">' + escapeHtml(m.label) + "</option>";
      })
      .join("");

    modal.classList.remove("hidden");
    document.getElementById("new-item-name").focus();
  }

  function closeAddModal() {
    document.getElementById("modal-add-item").classList.add("hidden");
    document.getElementById("form-add-item").reset();
  }

  // eventos
  function bindEvents() {
    document.getElementById("btn-theme").addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("btn-print").addEventListener("click", function () {
      window.print();
    });
    document.getElementById("btn-whatsapp-header").addEventListener("click", copyWhatsAppList);
    document.getElementById("btn-whatsapp-sticky").addEventListener("click", copyWhatsAppList);
    document.getElementById("btn-export-backup").addEventListener("click", exportBackupJson);

    document.getElementById("input-import-backup").addEventListener("change", function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          localStorage.setItem(STORAGE_KEY_V3, JSON.stringify(parsed));
          state = loadState();
          applyTheme();
          updateHeaderSummary();
          renderShoppingTab();
          renderDietTab();
          renderSemanaTab();
          renderMealPrepTab();
          renderMarketsTab();
          showToast("Backup restaurado.");
        } catch (err) {
          showToast("Arquivo de backup inválido.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.querySelectorAll(".tab-btn, .mob-nav-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tab = btn.getAttribute("data-tab");
        switchTab(tab);
        if (tab === "mercados") renderMarketsTab();
        if (tab === "semana") renderSemanaTab();
      });
    });

    document.getElementById("btn-focus-mode").addEventListener("click", function () {
      state.focusMode = !state.focusMode;
      saveState();
      applyFocusMode();
      showToast(state.focusMode ? "Modo corredor ativado." : "Modo completo restaurado.");
    });

    document.getElementById("period-segmented").addEventListener("click", function (e) {
      var btn = e.target.closest(".period-btn");
      if (!btn) return;
      state.period = btn.getAttribute("data-period");
      saveState();
      renderShoppingTab();
    });

    document.getElementById("toggle-kitchen").addEventListener("change", function (e) {
      state.includeKitchen = e.target.checked;
      saveState();
      renderShoppingTab();
    });
    document.getElementById("toggle-movein").addEventListener("change", function (e) {
      state.includeMoveIn = e.target.checked;
      saveState();
      renderShoppingTab();
    });
    document.getElementById("toggle-move-checked").addEventListener("change", function (e) {
      state.moveCheckedToBottom = e.target.checked;
      saveState();
      renderShoppingItems();
    });

    document.getElementById("input-budget-cap").addEventListener("input", function (e) {
      var val = parseFloat(e.target.value);
      if (!isNaN(val) && val >= 0) {
        state.budgetCaps[state.period] = val;
        saveState();
        renderShoppingKPIs(computeShoppingStats());
      }
    });

    document.getElementById("budget-breakdown-card").addEventListener("click", function (e) {
      var seg = e.target.closest("[data-filter-cat]");
      if (!seg) return;
      var catId = seg.getAttribute("data-filter-cat");
      state.categoryFilter = state.categoryFilter === catId ? "all" : catId;
      saveState();
      renderCategorySelect();
      renderShoppingItems();
    });

    document.getElementById("market-filter-bar").addEventListener("click", function (e) {
      var pill = e.target.closest(".market-pill");
      if (!pill) return;
      state.marketFilter = pill.getAttribute("data-market");
      saveState();
      renderMarketFilterBar(computeShoppingStats());
      renderShoppingItems();
    });

    document.getElementById("select-category").addEventListener("change", function (e) {
      state.categoryFilter = e.target.value;
      saveState();
      renderShoppingItems();
    });

    document.getElementById("select-status").addEventListener("change", function (e) {
      state.statusFilter = e.target.value;
      saveState();
      renderShoppingItems();
    });

    document.getElementById("select-sort").addEventListener("change", function (e) {
      state.sortBy = e.target.value;
      saveState();
      renderShoppingItems();
    });

    document.getElementById("input-search").addEventListener("input", function (e) {
      state.searchQuery = e.target.value;
      saveState();
      renderShoppingItems();
    });

    document.getElementById("btn-save-history").addEventListener("click", function () {
      var stats = computeShoppingStats();
      var amount = stats.inCartTotal > 0 ? stats.inCartTotal : stats.totalPlanned;
      var count = stats.inCartTotal > 0 ? stats.checkedCount : stats.buyableCount;
      var periodObj = DATA.periods.find(function (p) { return p.id === state.period; }) || DATA.periods[1];
      state.purchaseHistory.push({
        id: "hist_" + Date.now(),
        date: getTodayISO(),
        label: periodObj.label,
        itemsCount: count,
        amount: roundQty(amount)
      });
      saveState();
      renderPurchaseHistory();
      showToast("Compra registrada: " + formatBRL(amount));
    });

    document.getElementById("purchase-history-list").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-del-history]");
      if (!btn) return;
      var id = btn.getAttribute("data-del-history");
      state.purchaseHistory = state.purchaseHistory.filter(function (h) { return h.id !== id; });
      saveState();
      renderPurchaseHistory();
    });

    document.getElementById("btn-clear-checked").addEventListener("click", function () {
      state.checkedItems = {};
      saveState();
      renderShoppingTab();
      showToast("Carrinho limpo.");
    });

    document.getElementById("btn-reset-list").addEventListener("click", function () {
      state.checkedItems = {};
      state.pantryItems = {};
      state.qtyOverrides = {};
      state.priceOverrides = {};
      state.customItems = [];
      state.budgetCaps = { semana: 480, restante_mes: 850, mes_cheio: 1200 };
      saveState();
      renderShoppingTab();
      showToast("Lista restaurada.");
    });

    var listContainer = document.getElementById("shopping-list-container");

    listContainer.addEventListener("click", function (e) {
      var target = e.target.closest("[data-action]");
      if (!target) return;
      var action = target.getAttribute("data-action");
      var id = target.getAttribute("data-id");
      var item = getAllItems().find(function (i) { return i.id === id; });
      if (!item) return;

      if (action === "qty-inc" || action === "qty-dec") {
        var step = Number(item.step) || 0.5;
        var current = getItemQty(item);
        var next = action === "qty-inc" ? current + step : Math.max(0, current - step);
        state.qtyOverrides[getQtyOverrideKey(id)] = roundQty(next);
        saveState();
        renderShoppingTab();
      } else if (action === "toggle-pantry") {
        state.pantryItems[id] = !state.pantryItems[id];
        if (state.pantryItems[id]) delete state.checkedItems[id];
        saveState();
        renderShoppingTab();
        showToast(state.pantryItems[id] ? "Marcado como em casa." : "Voltou para a lista.");
      } else if (action === "reset-item") {
        delete state.qtyOverrides[getQtyOverrideKey(id)];
        delete state.priceOverrides[id];
        saveState();
        renderShoppingTab();
        showToast("Item restaurado.");
      } else if (action === "delete-custom") {
        state.customItems = state.customItems.filter(function (c) { return c.id !== id; });
        delete state.checkedItems[id];
        delete state.pantryItems[id];
        saveState();
        renderShoppingTab();
        showToast("Item removido.");
      }
    });

    listContainer.addEventListener("change", function (e) {
      var target = e.target;
      var action = target.getAttribute("data-action");
      var id = target.getAttribute("data-id");
      if (!action || !id) return;

      if (action === "toggle-check") {
        state.checkedItems[id] = target.checked;
        saveState();
        renderShoppingTab();
      } else if (action === "qty-input") {
        var q = Math.max(0, parseFloat(target.value) || 0);
        state.qtyOverrides[getQtyOverrideKey(id)] = roundQty(q);
        saveState();
        renderShoppingTab();
      } else if (action === "price-input") {
        var p = Math.max(0, parseFloat(target.value) || 0);
        state.priceOverrides[id] = roundQty(p);
        saveState();
        renderShoppingTab();
      }
    });

    document.getElementById("btn-open-add-modal").addEventListener("click", openAddModal);
    document.getElementById("btn-close-modal").addEventListener("click", closeAddModal);
    document.getElementById("btn-cancel-modal").addEventListener("click", closeAddModal);
    document.getElementById("modal-add-item").addEventListener("click", function (e) {
      if (e.target.id === "modal-add-item") closeAddModal();
    });

    document.getElementById("form-add-item").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("new-item-name").value.trim();
      if (!name) return;
      var category = document.getElementById("new-item-category").value;
      var market = document.getElementById("new-item-market").value;
      var qtyVal = Math.max(0.1, parseFloat(document.getElementById("new-item-qty").value) || 1);
      var unit = document.getElementById("new-item-unit").value.trim() || "un";
      var unitPrice = Math.max(0, parseFloat(document.getElementById("new-item-price").value) || 0);
      var note = document.getElementById("new-item-note").value.trim();

      state.customItems.push({
        id: "custom_" + Date.now(),
        isCustom: true,
        name: name,
        category: category,
        market: market,
        unit: unit,
        unitPrice: roundQty(unitPrice),
        qtyValue: roundQty(qtyVal),
        step: 1,
        weeklyFresh: false,
        note: note
      });

      if (getCategoryMap()[category] && getCategoryMap()[category].group === "movein") state.includeMoveIn = true;
      if (getCategoryMap()[category] && getCategoryMap()[category].group === "kitchen") state.includeKitchen = true;

      saveState();
      closeAddModal();
      renderShoppingTab();
      showToast("Item adicionado.");
    });

    document.getElementById("btn-open-compare-modal").addEventListener("click", function () {
      updateCompareModal();
      document.getElementById("modal-compare").classList.remove("hidden");
    });
    document.getElementById("btn-close-compare").addEventListener("click", function () {
      document.getElementById("modal-compare").classList.add("hidden");
    });
    document.getElementById("modal-compare").addEventListener("click", function (e) {
      if (e.target.id === "modal-compare") document.getElementById("modal-compare").classList.add("hidden");
    });
    ["cmp-a-qty", "cmp-a-price", "cmp-b-qty", "cmp-b-price"].forEach(function (cid) {
      document.getElementById(cid).addEventListener("input", updateCompareModal);
    });

    document.getElementById("profiles-grid").addEventListener("click", function (e) {
      var addBtn = e.target.closest("[data-water-add]");
      if (addBtn) {
        var who = addBtn.getAttribute("data-water-add");
        var ml = Number(addBtn.getAttribute("data-ml")) || 0;
        state.waterMl[who] = Math.max(0, (Number(state.waterMl[who]) || 0) + ml);
        saveState();
        renderProfiles();
        return;
      }
      var resetBtn = e.target.closest("[data-water-reset]");
      if (resetBtn) {
        state.waterMl[resetBtn.getAttribute("data-water-reset")] = 0;
        saveState();
        renderProfiles();
      }
    });

    document.getElementById("profiles-grid").addEventListener("change", function (e) {
      var wKey = e.target.getAttribute("data-weight-profile");
      if (wKey) {
        var val = parseFloat(e.target.value);
        if (!isNaN(val) && val >= 35 && val <= 250) {
          state.weightsKg[wKey] = val;
          saveState();
          updateHeaderSummary();
          renderProfiles();
          showToast("Peso atualizado.");
        }
        return;
      }
      var tKey = e.target.getAttribute("data-target-weight");
      if (tKey) {
        var tv = parseFloat(e.target.value);
        if (!isNaN(tv) && tv >= 35 && tv <= 250) {
          state.targetWeightsKg[tKey] = tv;
          saveState();
          updateHeaderSummary();
          showToast("Meta atualizada.");
        }
      }
    });

    document.getElementById("diet-view-segmented").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-view]");
      if (!btn) return;
      state.dietView = btn.getAttribute("data-view");
      saveState();
      renderMeals();
    });

    document.getElementById("diet-weight-segmented").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-weight]");
      if (!btn) return;
      state.dietWeightMode = btn.getAttribute("data-weight");
      saveState();
      renderMeals();
    });

    document.getElementById("diet-bean-segmented").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-bean]");
      if (!btn) return;
      state.beanMode = btn.getAttribute("data-bean");
      saveState();
      renderMeals();
      renderMealPrepTab();
    });

    document.getElementById("btn-reset-today-meals").addEventListener("click", function () {
      state.mealsDoneToday = {};
      state.waterMl = { ele: 0, ela: 0 };
      saveState();
      renderDietTab();
      showToast("Dia reiniciado.");
    });

    document.getElementById("meals-container").addEventListener("click", function (e) {
      var optBtn = e.target.closest("[data-opt-id]");
      if (optBtn) {
        state.selectedMealOptions[optBtn.getAttribute("data-meal-id")] = optBtn.getAttribute("data-opt-id");
        saveState();
        renderMeals();
        return;
      }
      var toggleMeal = e.target.closest("[data-toggle-meal]");
      if (toggleMeal) {
        var mId = toggleMeal.getAttribute("data-toggle-meal");
        state.mealsDoneToday[mId] = !state.mealsDoneToday[mId];
        saveState();
        renderProfiles();
        renderMeals();
      }
    });

    document.getElementById("recipes-grid").addEventListener("click", function (e) {
      var card = e.target.closest("[data-recipe-id]");
      if (!card) return;
      var rid = card.getAttribute("data-recipe-id");
      state.openRecipes[rid] = !state.openRecipes[rid];
      saveState();
      renderRecipes();
    });

    document.getElementById("btn-add-streak-day").addEventListener("click", function () {
      state.streakDays += 1;
      saveState();
      updateHeaderSummary();
      renderSemanaTab();
      showToast("Dia registrado (" + state.streakDays + ").");
    });

    document.getElementById("btn-reset-streak").addEventListener("click", function () {
      state.streakDays = 0;
      saveState();
      updateHeaderSummary();
      renderSemanaTab();
    });

    document.getElementById("form-add-weight").addEventListener("submit", function (e) {
      e.preventDefault();
      var person = document.getElementById("weight-person").value;
      var date = document.getElementById("weight-date").value || getTodayISO();
      var val = parseFloat(document.getElementById("weight-value").value);
      if (isNaN(val) || val < 35 || val > 250) return;

      state.weightLog.push({
        id: "w_" + Date.now(),
        person: person,
        date: date,
        weight: roundQty(val)
      });
      state.weightsKg[person] = roundQty(val);
      saveState();
      updateHeaderSummary();
      renderProfiles();
      renderSemanaTab();
      document.getElementById("weight-value").value = "";
      showToast("Pesagem salva.");
    });

    document.getElementById("weight-log-list").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-del-weight]");
      if (!btn) return;
      var wid = btn.getAttribute("data-del-weight");
      state.weightLog = state.weightLog.filter(function (w) { return w.id !== wid; });
      saveState();
      renderSemanaTab();
    });

    document.getElementById("weekly-plan-grid").addEventListener("change", function (e) {
      var idx = e.target.getAttribute("data-week-idx");
      var slot = e.target.getAttribute("data-week-slot");
      if (idx === null || !slot) return;
      state.weeklyPlan[Number(idx)][slot] = e.target.value;
      saveState();
      showToast("Cardápio atualizado.");
    });

    document.getElementById("btn-shuffle-week").addEventListener("click", function () {
      var lunches = ["Frango desfiado + arroz e legumes", "Acém moído + arroz e legumes", "Lombo suíno + arroz e legumes"];
      var dinners = ["Acém moído + mandioca", "Frango desfiado + macarrão", "Lombo suíno + arroz/feijão", "Frango desfiado + mandioca", "Acém moído + macarrão"];
      for (var i = 0; i < 6; i++) {
        state.weeklyPlan[i].lunch = lunches[Math.floor(Math.random() * lunches.length)];
        if (i !== 5) {
          state.weeklyPlan[i].dinner = dinners[Math.floor(Math.random() * dinners.length)];
        }
      }
      saveState();
      renderWeeklyPlan();
      showToast("Variação gerada.");
    });

    document.getElementById("btn-reset-week").addEventListener("click", function () {
      state.weeklyPlan = cloneWeeklyPlan();
      saveState();
      renderWeeklyPlan();
      showToast("Cardápio padrão restaurado.");
    });

    document.getElementById("prep-days-segmented").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-days]");
      if (!btn) return;
      state.prepDays = Number(btn.getAttribute("data-days")) || 5;
      saveState();
      renderMealPrepTab();
    });

    document.getElementById("prep-steps-list").addEventListener("change", function (e) {
      var stepId = e.target.getAttribute("data-prep-step");
      if (!stepId) return;
      state.prepStepsDone[stepId] = e.target.checked;
      saveState();
      renderMealPrepTab();
    });

    document.getElementById("btn-reset-prep-steps").addEventListener("click", function () {
      state.prepStepsDone = {};
      saveState();
      renderMealPrepTab();
    });

    document.querySelectorAll("[data-timer-min]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (timerInterval) {
          clearInterval(timerInterval);
          timerInterval = null;
        }
        timerSeconds = (Number(btn.getAttribute("data-timer-min")) || 20) * 60;
        updateTimerDisplay();
      });
    });

    document.getElementById("btn-timer-toggle").addEventListener("click", function () {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        updateTimerDisplay();
      } else {
        if (timerSeconds <= 0) timerSeconds = 20 * 60;
        timerInterval = setInterval(function () {
          timerSeconds -= 1;
          if (timerSeconds <= 0) {
            timerSeconds = 0;
            clearInterval(timerInterval);
            timerInterval = null;
            playTimerBeep();
            showToast("Tempo encerrado.");
          }
          updateTimerDisplay();
        }, 1000);
        updateTimerDisplay();
      }
    });

    document.getElementById("btn-timer-reset").addEventListener("click", function () {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
      timerSeconds = 20 * 60;
      updateTimerDisplay();
    });

    document.getElementById("markets-directory-grid").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-goto-market]");
      if (!btn) return;
      state.marketFilter = btn.getAttribute("data-goto-market");
      saveState();
      switchTab("compras");
      renderShoppingTab();
    });
  }

  function init() {
    applyTheme();
    updateHeaderSummary();
    bindEvents();
    renderShoppingTab();
    renderDietTab();
    renderSemanaTab();
    renderMealPrepTab();
    renderMarketsTab();
    switchTab(state.activeTab);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  if ("serviceWorker" in navigator && (window.location.protocol === "https:" || window.location.protocol === "http:")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();
