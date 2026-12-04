import Chart from 'chart.js/auto';

// ============================================================================
// 1. UTILIDADES & CONSTANTES GLOBALES
// ============================================================================

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMXN(amount, decimals = 2) {
  const num = Number(amount) || 0;
  return (
    '$' +
    num.toLocaleString('es-MX', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }) +
    ' MXN'
  );
}

const IMAGES = {
  heroSmartBin:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDDRGWRgiJVTFwScBeGJmmTqwyJUtVQ3tME_IFNdCJDrFqQ-PLaIwfajMFuF4Z6zaBSWW_uHtFqKEe-zl9qxjkS1BOAp40JQiw2zPcEhFgPseuVPq9wjdBpBWhu_30Z-1Y0KvF7vLK2EfzhvB3QlsRIeJedwXGOut0O8bNDwdejpJJOREigSq9AZUEzigSJEPfwRhfxmyrrVEW_Xky7xqL6Ojw7HAT98D8dk4wa-19UZq1dBSRRMH-R',
  modelOffice:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBipl5AVEBNVT99BpoPIyGY38dF0Suo86KlGh6Dt8cVKHFKalLPV83QhBbFQZySkzWaKQ060WHKG17uPZDpvflwOn2o7sdgZFk9IOjqoKn63xCTcTg8tA1u1WXgelG4yPY0k50CwRgQTS66NWR9A1gapaSZZGw2tUxKaLDFN47JXiOSwn4bhrxashR97K7D6vxDSMxUFGgsTFVzl1fv2SuCh227p8xVEkIpCU-Lakm2lK2zkx3X15Nx',
  modelEnterprise:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDjSniJGynS59b_JnjvSax-n-8ncafnv1FjSYVWzWomtMnYNWM-vUyAnoCKvaQ8KOI5377_cK75M9Fh_C5-F6WZGajqEVYz3rTfIbWSj6nxwxswQnlCenr2oS14bSYf2QC3RTUj0AwjS_yKAVqQNN5b8jd-UMu3-jVrf4GdKvzQI77EqYYJRBGoK8LmCZWZLZ6vHOuA6Uxq80ZrLQmKcuEgEQAYPwr2LsT7UmDDVNawYKLvlzs5bHYP',
  modelIndustrial:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD2YOvwOEzSFhKHlPw4FZF5Mm9ELjF4wmi6d5yUwSsucqk0RH5hzooaz1ocWAK48nak_otFWZlk3z1H42O5NfHCqqfL5Zf_14PhPUnNFyUo7SRoeuvIg8PWAwn6Zvwepw_bxgSzxn2ob0gMAB8yAh1gfBKlr-QBgdpWXQdw8AMG7kIchY7RD5Ahkeo-xEJMvk5QxEQ54lwbh2XA4jf7QfyhaPWqNDdKW9B5T_m3q-oMyBhM6chdl_0u',
  checkoutProduct:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDQJdbNjwxN2KrUZMEmT_phzi7nbOsMc97atsl-TWLCEwBp4w2w6FX0hNKVJjn8H4sWASWC_eAZyHl0LyF5dTfvJhKAYBkj4o1CHjJGCmWt0sPsz2uPgy4tywCO2qLD3MVbUZIdzNWQ6F8acg9t5QFzu8c0yDQzUTHKUWFhBJNKv4lVP7FjtyZvDoS1iUXqgt3Jeca6yuYzXXat82W5ENBcPqUcxT_2xzSL51sNLDI',
  avatarSalesEngineer:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCf_FFeNYbKFmtOjQ19BlC12nVSNPHXNb90nkeFCRm7UDg7YFi5XkSE8A0uMExV9HqEkxfxZubPaoM5jvafw5McK1raByUv04HGPP2yMmBbp9hxLsncQbzPj4vE4KdORrA5HSoWxftzYCQ2iSW0GfNchPAUAFH-0XRLPZjllVVxCTROyWdhBEUdq2gA5IFO6xSjc8YDQ5AIXo_KiC7W3ScR02gzLFsTxxaR0M4v_C8',
  partOptical:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDfksPPUVwGMPEhq0CeTB4VkErN2mRc1biRAhteOc3QlEmHoSb8MTXQeOkU--TE7mnyMxfVZrid39vwh3h8ces301R8gvLf6sJOQxCGl_W0l5NM98ZlTik4s3vVzUCmf3Dv4LI7-ayN8OnWmWm-xHP0DBS0iYyraBtDFJOCjo_UEQhD0oxNJR2jqxfkQTjTPXKWqvoJqKLJNNUfjBmIQq2rO4TFOP-OH8BHVH6MxB3SqOXofsnOGoZc',
  partServo:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDydRTMegZgZVzPOHpBTvR3tkyU2_abbP4Lg6FbdC4BmOStsxx8kcCwKLiTuqgeY6a5buB3I3frgpo9ZJfdMUb9YN_IkZiYj3F_kDRxUwBV2LLSZDjznSYAzwAMoR7HYtnWsh9XnV6xBV7Y2vWH7htxrapij4tNXjTunD6XeeZgveTA-5axEuHVttiXXswCO0BAd2oyFp9goKLvQAYu-bD36rO0_ynhPbkL_b0ygkKLJP_PMCBXZ7b9',
  partUltrasonic:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA3dCh9gyiNRTZppiNS_i_vf3-6vjdr6GTpRsNUe8T-TM_4cWHKs12E_O5Lt12GCdNYDvC69TyLxV2STR3yrdyfjobcJkJJhfvBZpgGQGhsQCzpwu4L42dyVUgPb_hgTAF3zeorcT8Ai-tSPoLKKAQ1YdkE3AJVtt86wekm1K_qhPfCbQETkaQHrZJXtWB-BmxiKrMuyjEeclNjYdnCIMB4fkSQacZjUqFZ0A1kQ81jBj93Ynm_-0b7',
  partBattery:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBhkSoFKExio-HvqrVaVpT5QIDh2ZhRaF_0Uq8ECXEFgenzO-r0-6Q8vj1Ig5sIY8vfuDYWwJSagNLOZXzl9BlrrkAstogzvw41AuQtftFu75bzOglHVjdERj6k7xz2UQpKoIDaPjr42dqMFPXvwjVvS9ADJALfUNMlrF-pWNIAmWZD6MNQO9ZiI4JWW47grjxPQI9aiPzbZR9x1hBHaSmBXw1tWLH2aWCO6svfnswqcQLncqpv3COh',
};

const NAV_ITEMS = [
  { id: 'crm-ventas', label: 'CRM & ERP', icon: 'group_work' },
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'catalogo-smart-bin-ia', label: 'Catálogo & Smart Bin IA', icon: 'inventory_2' },
  { id: 'servicios-de-mantenimiento', label: 'Servicios de Mantenimiento', icon: 'build_circle' },
  { id: 'gestion-de-pedidos-checkout', label: 'Gestión de Pedidos & Checkout', icon: 'shopping_cart_checkout' },
  { id: 'bi-metricas-de-reciclaje', label: 'BI & Métricas de Reciclaje', icon: 'analytics' },
];

const TELEMETRY_ALERTS = [
  {
    id: 'AL-101',
    title: 'Stock Bajo: Smart Bin IA Enterprise',
    detail: '18 unidades disponibles (mínimo operativo: 20). Sugerida orden de ensamble.',
    time: 'Hace 4 min',
    route: 'crm-ventas',
    tone: 'tertiary',
  },
  {
    id: 'AL-102',
    title: 'Sensor Óptico 99.8% Online — Hospital Ángeles',
    detail: '14 unidades sincronizadas en Huixquilucan. Firmware v3.4.1 estable.',
    time: 'Hace 11 min',
    route: 'crm-ventas',
    tone: 'primary',
  },
  {
    id: 'AL-103',
    title: 'Servomotores de Compuerta 25Nm (<30 u.)',
    detail: '24 piezas en almacén central; PO-2024-0891 en producción.',
    time: 'Hace 27 min',
    route: 'servicios-de-mantenimiento',
    tone: 'secondary',
  },
];

// ============================================================================
// 2. CATÁLOGO BASE, COSTOS ERP & RECONCILIACIÓN FINANCIERA DEL DASHBOARD
// ============================================================================

const CATALOG_MODELS = {
  office: {
    key: 'office',
    name: 'Smart Bin IA Office',
    fullName: 'Smart Bin IA Office (2 Compartimentos)',
    badgeLeft: '2 Compartimentos',
    badgeRight: 'Oficinas / Retail',
    price: 15500,
    sku: 'SB-OFF-60',
    image: IMAGES.modelOffice,
    description:
      'Optimizado para oficinas corporativas, recepciones y áreas de coworking con separación ágil de residuo común y envases.',
    specs: [
      { label: 'Capacidad Total:', value: '60 Litros (2x30L)', accent: 'text-on-surface' },
      { label: 'Separación:', value: 'Orgánico • PET/Envase', accent: 'text-primary' },
      { label: 'Mecanismo:', value: 'Doble Tapa Asíncrona', accent: 'text-on-surface' },
      { label: 'Autonomía Batería:', value: '72h / Cable Red', accent: 'text-on-surface' },
    ],
    availability: 'Entrega Inmediata',
  },
  enterprise: {
    key: 'enterprise',
    name: 'Smart Bin IA Enterprise',
    fullName: 'Smart Bin IA Enterprise (4 Compartimentos)',
    badgeLeft: '4 Compartimentos',
    badgeRight: 'Sedes & Universidades',
    price: 18900,
    sku: 'SB-ENT-120',
    featured: true,
    image: IMAGES.modelEnterprise,
    description:
      'El sistema completo de 4 flujos sincronizados: orgánico, plástico PET certificado, metales/envases y papel/cartón.',
    specs: [
      { label: 'Capacidad Total:', value: '180 Litros (4x45L)', accent: 'text-on-surface' },
      { label: 'Separación Cuádruple:', value: 'Orgánico, PET, Latas, Papel', accent: 'text-secondary' },
      { label: 'Sensores Llenado:', value: 'Ultrasónico 4x canales', accent: 'text-on-surface' },
      { label: 'Pantalla Informativa:', value: 'E-Ink feedback visual', accent: 'text-on-surface' },
    ],
    availability: 'Garantía 3 Años',
  },
  industrial: {
    key: 'industrial',
    name: 'Smart Bin IA Industrial',
    fullName: 'Smart Bin IA Industrial (Heavy Duty + Prensa)',
    badgeLeft: 'Heavy Duty',
    badgeRight: 'Centros Logísticos',
    price: 27500,
    sku: 'SB-IND-360',
    image: IMAGES.modelIndustrial,
    description:
      'Construcción de uso rudo con compactador electromecánico interno con ratio 5:1 para grandes volúmenes y logística pesada.',
    specs: [
      { label: 'Capacidad Efectiva:', value: '450L (Compactado)', accent: 'text-on-surface' },
      { label: 'Prensa Hidráulica:', value: 'Fuerza 600 kg integrada', accent: 'text-on-surface' },
      { label: 'Blindaje Antivandálico:', value: 'IK10 / IP66 Exterior', accent: 'text-on-surface' },
      { label: 'Geolocalización:', value: 'GPS + Acelerómetro', accent: 'text-on-surface' },
    ],
    availability: 'Renting Disponible',
  },
};

const INITIAL_HARDWARE_INVENTORY = [
  {
    id: 'HW-OFF',
    modelKey: 'office',
    name: 'Smart Bin IA Office',
    spec: '60L, Inferencia Edge, SKU: SB-OFF-60',
    stock: 64,
    stockNote: '',
    unitCost: 9800,
    status: 'Disponible',
    statusType: 'ok',
    actionLabel: 'Vincular a Pedido',
    actionType: 'link',
  },
  {
    id: 'HW-ENT',
    modelKey: 'enterprise',
    name: 'Smart Bin IA Enterprise',
    spec: '120L, Sensor NIR, SKU: SB-ENT-120',
    stock: 18,
    stockNote: '(Mínimo: 20)',
    unitCost: 11900,
    status: 'Stock bajo',
    statusType: 'warn',
    actionLabel: 'Reordenar',
    actionType: 'reorder',
  },
  {
    id: 'HW-IND',
    modelKey: 'industrial',
    name: 'Smart Bin IA Industrial',
    spec: '360L, Compactador Hidráulico, SKU: SB-IND-360',
    stock: 56,
    stockNote: '(+20 esperadas)',
    unitCost: 17600,
    status: 'En tránsito',
    statusType: 'transit',
    actionLabel: 'Rastrear Lote',
    actionType: 'track',
  },
];

const SPARE_PARTS_CATALOG = [
  {
    id: 'PART-OPT',
    sku: 'ECO-CAM-4K-AI',
    name: 'Módulo Óptico / Cámara AI 4K',
    shortDesc: 'Sensor espectrométrico NIR, Zafiro',
    longDesc:
      'Unidad de visión computacional con acelerador NPU integrado de 4 TOPS, lente gran angular antiempañante y sellado IP65.',
    price: 5600,
    erpCost: 3500,
    stock: 145,
    stockNote: '',
    status: 'Disponible',
    statusType: 'ok',
    badgeText: 'En Stock (48h)',
    badgeClass: 'bg-primary text-on-primary',
    sla: 'Reemplazo en 4h',
    image: IMAGES.partOptical,
  },
  {
    id: 'PART-SRV',
    sku: 'ECO-SRV-LOWP',
    name: 'Servomotores de Compuerta',
    shortDesc: 'Torque 25Nm sin escobillas, IP66',
    longDesc:
      'Motorreductor brushless de bajo consumo (12V) con engranes de acero templado y ciclo estimado en 2.5 millones de aperturas.',
    price: 2300,
    erpCost: 1450,
    stock: 24,
    stockNote: '(Crítico <30)',
    status: 'Stock bajo',
    statusType: 'warn',
    badgeText: 'En Stock (24h)',
    badgeClass: 'bg-primary text-on-primary',
    sla: 'Reposición en marcha',
    image: IMAGES.partServo,
  },
  {
    id: 'PART-SEN',
    sku: 'ECO-SEN-USPROX',
    name: 'Sensores Ultrasónicos & Proximidad',
    shortDesc: 'Medición continua 2m',
    longDesc:
      'Kit de transductores dobles para medición volumétrica de llenado en tiempo real y detección de manos sin contacto físico.',
    price: 1700,
    erpCost: 900,
    stock: 260,
    stockNote: '',
    status: 'Disponible',
    statusType: 'ok',
    badgeText: 'En Stock (24h)',
    badgeClass: 'bg-primary text-on-primary',
    sla: 'Stock para 6 meses',
    image: IMAGES.partUltrasonic,
  },
  {
    id: 'PART-BAT',
    sku: 'ECO-PWR-LIFEP4',
    name: 'Batería de Respaldo LiFePO4',
    shortDesc: '24V 40Ah, BMS Integrado',
    longDesc:
      'Módulo de energía autónomo con regulador solar inteligente, autonomía de hasta 72 horas continuas sin conexión a la red.',
    price: 3900,
    erpCost: 2450,
    stock: 75,
    stockNote: '(+50 en aduana)',
    status: 'En tránsito',
    statusType: 'transit',
    badgeText: 'Bajo Pedido (72h)',
    badgeClass: 'bg-tertiary text-on-tertiary',
    sla: 'Llegada estimada 3d',
    image: IMAGES.partBattery,
  },
];

const MEXICO_32_STATES_WEIGHTS = [
  { name: 'CDMX', weight: 485000 },
  { name: 'Nuevo León', weight: 362000 },
  { name: 'Jalisco', weight: 294000 },
  { name: 'Estado de México', weight: 228000 },
  { name: 'Querétaro', weight: 156000 },
  { name: 'Guanajuato', weight: 112000 },
  { name: 'Puebla', weight: 94500 },
  { name: 'Yucatán', weight: 82000 },
  { name: 'Chihuahua', weight: 76000 },
  { name: 'Baja California', weight: 68000 },
  { name: 'Quintana Roo', weight: 64500 },
  { name: 'Coahuila', weight: 59000 },
  { name: 'Sonora', weight: 54000 },
  { name: 'Veracruz', weight: 51500 },
  { name: 'San Luis Potosí', weight: 48000 },
  { name: 'Aguascalientes', weight: 44500 },
  { name: 'Sinaloa', weight: 41000 },
  { name: 'Tamaulipas', weight: 38500 },
  { name: 'Michoacán', weight: 36000 },
  { name: 'Hidalgo', weight: 33500 },
  { name: 'Morelos', weight: 31000 },
  { name: 'Baja California Sur', weight: 28500 },
  { name: 'Tabasco', weight: 26000 },
  { name: 'Durango', weight: 23500 },
  { name: 'Oaxaca', weight: 21500 },
  { name: 'Chiapas', weight: 19500 },
  { name: 'Zacatecas', weight: 17500 },
  { name: 'Nayarit', weight: 16000 },
  { name: 'Campeche', weight: 14500 },
  { name: 'Guerrero', weight: 13000 },
  { name: 'Colima', weight: 11500 },
  { name: 'Tlaxcala', weight: 9800 },
];

function allocateStateSales(weightsList, targetTotalSales) {
  const totalWeight = weightsList.reduce((acc, s) => acc + s.weight, 0);
  const allocated = weightsList.map((s) => ({
    name: s.name,
    value: Math.round(((s.weight / totalWeight) * targetTotalSales) / 100) * 100,
  }));
  const currentSum = allocated.reduce((acc, s) => acc + s.value, 0);
  const diff = targetTotalSales - currentSum;
  if (allocated.length > 0 && diff !== 0) {
    allocated[0].value += diff;
  }
  return allocated;
}

function buildReconciledDashboardPeriod({
  officeUnits,
  enterpriseUnits,
  industrialUnits,
  maintUnits,
  partsMix,
  maintUnitPrice,
  maintUnitCost,
  gananciasBadge,
  unidadesBadge,
  margenBadge,
}) {
  const officeCost = INITIAL_HARDWARE_INVENTORY.find((h) => h.id === 'HW-OFF').unitCost;
  const enterpriseCost = INITIAL_HARDWARE_INVENTORY.find((h) => h.id === 'HW-ENT').unitCost;
  const industrialCost = INITIAL_HARDWARE_INVENTORY.find((h) => h.id === 'HW-IND').unitCost;

  const partLookup = Object.fromEntries(SPARE_PARTS_CATALOG.map((p) => [p.id, p]));
  const partsUnits = partsMix.reduce((acc, item) => acc + item.qty, 0);
  const partsSales = partsMix.reduce((acc, item) => acc + item.qty * partLookup[item.id].price, 0);
  const partsCost = partsMix.reduce((acc, item) => acc + item.qty * partLookup[item.id].erpCost, 0);

  const lines = [
    {
      label: 'Smart Bin IA Office',
      units: officeUnits,
      sales: officeUnits * CATALOG_MODELS.office.price,
      cost: officeUnits * officeCost,
    },
    {
      label: 'Smart Bin IA Enterprise',
      units: enterpriseUnits,
      sales: enterpriseUnits * CATALOG_MODELS.enterprise.price,
      cost: enterpriseUnits * enterpriseCost,
    },
    {
      label: 'Smart Bin IA Industrial',
      units: industrialUnits,
      sales: industrialUnits * CATALOG_MODELS.industrial.price,
      cost: industrialUnits * industrialCost,
    },
    {
      label: 'Mantenimiento',
      units: maintUnits,
      sales: maintUnits * maintUnitPrice,
      cost: maintUnits * maintUnitCost,
    },
    {
      label: 'Piezas de repuesto',
      units: partsUnits,
      sales: partsSales,
      cost: partsCost,
    },
  ].map((line) => ({
    ...line,
    profit: line.sales - line.cost,
    marginPct: line.sales > 0 ? ((line.sales - line.cost) / line.sales) * 100 : 0,
  }));

  const totalSales = lines.reduce((acc, l) => acc + l.sales, 0);
  const totalCost = lines.reduce((acc, l) => acc + l.cost, 0);
  const totalProfit = lines.reduce((acc, l) => acc + l.profit, 0);
  const totalUnits = lines.reduce((acc, l) => acc + l.units, 0);
  const hwUnits = officeUnits + enterpriseUnits + industrialUnits;
  const marginPct = totalSales > 0 ? ((totalProfit / totalSales) * 100).toFixed(1) + '%' : '0.0%';

  return {
    totals: {
      totalSales,
      totalCost,
      totalProfit,
      totalUnits,
    },
    kpis: {
      ganancias: formatMXN(totalProfit, 0),
      gananciasSub: `Sobre ventas totales de ${formatMXN(totalSales, 0)}`,
      gananciasBadge,
      unidades: totalUnits.toLocaleString('es-MX'),
      unidadesSub: `${hwUnits.toLocaleString('es-MX')} Bins IA • ${maintUnits.toLocaleString('es-MX')} Serv. • ${partsUnits.toLocaleString('es-MX')} Piezas`,
      unidadesBadge,
      margen: marginPct,
      margenSub: `Costo directo total: ${formatMXN(totalCost, 0)}`,
      margenBadge,
    },
    states: allocateStateSales(MEXICO_32_STATES_WEIGHTS, totalSales),
    products: {
      labels: lines.map((l) => l.label),
      revenue: lines.map((l) => l.profit),
      sales: lines.map((l) => l.sales),
      costs: lines.map((l) => l.cost),
      margins: lines.map((l) => l.marginPct),
      units: lines.map((l) => l.units),
    },
  };
}

const DASHBOARD_DATA = {
  mes: buildReconciledDashboardPeriod({
    officeUnits: 95,
    enterpriseUnits: 68,
    industrialUnits: 34,
    maintUnits: 62,
    maintUnitPrice: 3400,
    maintUnitCost: 2050,
    partsMix: [
      { id: 'PART-OPT', qty: 14 },
      { id: 'PART-SRV', qty: 12 },
      { id: 'PART-SEN', qty: 17 },
      { id: 'PART-BAT', qty: 10 },
    ],
    gananciasBadge: '+14.8% vs mes anterior',
    unidadesBadge: '+9.2% en hardware & kits',
    margenBadge: 'Utilidad neta reconciliada vs ERP',
  }),
  trimestre: buildReconciledDashboardPeriod({
    officeUnits: 282,
    enterpriseUnits: 214,
    industrialUnits: 108,
    maintUnits: 196,
    maintUnitPrice: 3550,
    maintUnitCost: 2050,
    partsMix: [
      { id: 'PART-OPT', qty: 42 },
      { id: 'PART-SRV', qty: 34 },
      { id: 'PART-SEN', qty: 46 },
      { id: 'PART-BAT', qty: 30 },
    ],
    gananciasBadge: '+18.4% vs trimestre anterior',
    unidadesBadge: '+12.5% en hardware & kits',
    margenBadge: 'Utilidad neta reconciliada vs ERP',
  }),
  anio: buildReconciledDashboardPeriod({
    officeUnits: 1120,
    enterpriseUnits: 860,
    industrialUnits: 436,
    maintUnits: 812,
    maintUnitPrice: 3650,
    maintUnitCost: 2020,
    partsMix: [
      { id: 'PART-OPT', qty: 168 },
      { id: 'PART-SRV', qty: 132 },
      { id: 'PART-SEN', qty: 184 },
      { id: 'PART-BAT', qty: 116 },
    ],
    gananciasBadge: '+24.2% vs año anterior',
    unidadesBadge: '+19.8% en hardware & kits',
    margenBadge: 'Utilidad neta reconciliada vs ERP',
  }),
};

const ALL_32_STATE_NAMES = MEXICO_32_STATES_WEIGHTS.map((s) => s.name).sort((a, b) =>
  a.localeCompare(b, 'es')
);

// ============================================================================
// 3. DATOS DE EDGE AI, CRM, COMPRAS & BI
// ============================================================================

const EDGE_AI_ROWS = [
  {
    icon: 'water_bottle',
    iconColor: 'text-secondary',
    material: 'Plástico PET & Termoplásticos',
    sensor: 'Espectrometría NIR + RGB',
    precision: 99.4,
    barColor: 'bg-secondary',
    textColor: 'text-secondary',
    diversion: 'Compuerta B (Canal Azul)',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
  },
  {
    icon: 'eco',
    iconColor: 'text-primary',
    material: 'Materia Orgánica & Compost',
    sensor: 'Cámara IR Térmica + Visión 3D',
    precision: 98.9,
    barColor: 'bg-primary',
    textColor: 'text-primary',
    diversion: 'Compuerta A (Canal Verde)',
    badgeClass: 'bg-primary-container text-on-primary-container',
  },
  {
    icon: 'inventory',
    iconColor: 'text-tertiary',
    material: 'Celulosa, Cartón & Papel Blanco',
    sensor: 'Análisis de Textura y Densidad',
    precision: 97.6,
    barColor: 'bg-tertiary-container',
    textColor: 'text-tertiary',
    diversion: 'Compuerta D (Canal Amarillo)',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
  {
    icon: 'takeout_dining',
    iconColor: 'text-on-surface-variant',
    material: 'Aluminio, Latas & Metales Ligeros',
    sensor: 'Sensor Inductivo + Inferencia Visual',
    precision: 99.1,
    barColor: 'bg-primary',
    textColor: 'text-primary',
    diversion: 'Compuerta C (Canal Gris)',
    badgeClass: 'bg-primary-container text-on-primary-container',
  },
];

const INITIAL_CRM_CLIENTS = [
  {
    id: 'CL-9021',
    name: 'Hospital Ángeles Metropolitano',
    tier: 'Cuenta Platinum',
    email: 'compras.medicas@angeles-metro.mx',
    phone: '+52 (55) 5424-7200 ext. 410',
    contactName: 'Dra. Claudia Fuentes V.',
    contactRole: 'Directora de Operaciones & ESG',
    address: 'Vialidad de la Barranca 24, Huixquilucan',
    fullAddress: 'Vialidad de la Barranca 24, Huixquilucan, Edo Mex',
    binsCount: 14,
    binModel: 'Mod. UltraClean 120L PET + Org',
    hasMaintenance: true,
    maintenanceLabel: 'Mantenimiento Activo (SLA 4h)',
    pendingDispatch: false,
    addressVerified: true,
    accessibilityShort: 'Rampa Médica Aislada • Elevador Montacargas Carga #2',
    accessibilityChecklist: [
      'Rampa de descarga sin desnivel (Nivel 0)',
      'Puertas y accesos mín. 120 cm ancho',
      'Horario preferente: 06:00 - 09:30 hrs',
    ],
    syncStatus: 'Última sync telemétrica: hace 4 min',
    syncPulse: true,
    capacityPct: '73.4%',
    sensorOnlinePct: '99.8% Online',
    firmware: 'Firmware v3.4.1 Estable',
    opportunity:
      'Este cliente genera un alto volumen de residuos biológicos inertes. Recomendar recambio trimestral del filtro HEPA de olores y extensión del SLA de mantenimiento preventivo a 2 horas.',
    opportunityAddon: '+ 4 Sensores Odor-Guard',
    interactions: [
      {
        icon: 'phone_callback',
        tone: 'text-primary',
        title: 'Llamada de Onboarding & Calibración',
        meta: 'Ayer 16:30 hrs • Ing. Manuel Ortega',
      },
      {
        icon: 'local_shipping',
        tone: 'text-secondary',
        title: 'Confirmación de Despacho Inicial',
        meta: '14 Oct, 11:15 hrs • Logística Central',
      },
    ],
  },
  {
    id: 'CL-8442',
    name: 'Universidad Tecnológica del Valle',
    tier: 'Cuenta Campus',
    email: 'sustentabilidad@utvalle.edu.mx',
    phone: '+52 (55) 7890-1122',
    contactName: 'Mtro. Ernesto Ibáñez R.',
    contactRole: 'Coordinador de Campus Sustentable',
    address: 'Av. Instituto Politécnico 3400, Gustavo A. Madero',
    fullAddress: 'Av. Instituto Politécnico 3400, Gustavo A. Madero, CDMX',
    binsCount: 28,
    binModel: 'Mod. Campus 240L Tri-Fila',
    hasMaintenance: false,
    maintenanceLabel: 'Sin Mantenimiento (Solo Hardware)',
    pendingDispatch: true,
    addressVerified: true,
    accessibilityShort: 'Acceso vehicular nivel de piso • Requiere confirmación SMS previa',
    accessibilityChecklist: [
      'Acceso vehicular nivel de piso sin escalones',
      'Bahía de descarga techada de 3.0 m',
      'Confirmación SMS al área de intendencia',
    ],
    syncStatus: 'Garantía Base 12 meses vigente',
    syncPulse: false,
    capacityPct: '64.0%',
    sensorOnlinePct: '99.1% Online',
    firmware: 'Firmware v3.4.1 Estable',
    opportunity:
      'Flota de 28 equipos en auditorios estudiantiles de alto tráfico. Sugerir revisión preventiva semestral opcional y kit de etiquetas Braille de refuerzo.',
    opportunityAddon: '+ Kit Braille Campus',
    interactions: [
      {
        icon: 'local_shipping',
        tone: 'text-secondary',
        title: 'Programación de entrega en Lote #2',
        meta: 'Hoy 09:20 hrs • Coordinación Logística',
      },
    ],
  },
  {
    id: 'CL-7210',
    name: 'GreenHub Cowork Polanco',
    tier: 'Cuenta Corporativa',
    email: 'facilities@greenhub-mex.io',
    phone: '+52 (55) 9138-0050',
    contactName: 'Lic. Sofía Navarro P.',
    contactRole: 'Head of Workplace & Facilities',
    address: 'Campos Elíseos 204, Polanco V Sección',
    fullAddress: 'Campos Elíseos 204, Polanco V Sección, CDMX',
    binsCount: 6,
    binModel: 'Mod. Executive Compact 60L',
    hasMaintenance: true,
    maintenanceLabel: 'Mantenimiento Activo (SLA 8h)',
    pendingDispatch: false,
    addressVerified: true,
    accessibilityShort: 'Rampa certificada WCAG, elevador de carga con señalética Braille',
    accessibilityChecklist: [
      'Rampa certificada pendiente máx. 6%',
      'Elevador de carga con señalética Braille',
      'Entrega nocturna autorizada 20:00 hrs',
    ],
    syncStatus: 'Auto-calibración óptica completada',
    syncPulse: false,
    capacityPct: '58.2%',
    sensorOnlinePct: '100% Online',
    firmware: 'Firmware v3.4.2 Estable',
    opportunity:
      'Alto flujo de cápsulas y envases PET en zonas de cafetería. Oportunidad de ampliar con 2 módulos Smart Bin IA Office adicionales para piso 8.',
    opportunityAddon: '+ 2 Unidades Office 60L',
    interactions: [
      {
        icon: 'verified',
        tone: 'text-primary',
        title: 'Certificado ESG Trimestral Emitido',
        meta: '12 Oct, 14:00 hrs • Plataforma BI',
      },
    ],
  },
  {
    id: 'CL-6119',
    name: 'Operadora Logística Tlalnepantla',
    tier: 'Cuenta Industrial',
    email: 'compras@oplogistica-mex.com',
    phone: '+52 (55) 5390-8800',
    contactName: 'Ing. Roberto Salgado T.',
    contactRole: 'Gerente de Seguridad e Higiene Industrial',
    address: 'Vía Dr. Gustavo Baz 2160, Tlalnepantla',
    fullAddress: 'Vía Dr. Gustavo Baz 2160, Tlalnepantla, Edo Mex',
    binsCount: 10,
    binModel: 'Mod. HeavyDuty Industrial 360L',
    hasMaintenance: false,
    maintenanceLabel: 'En Garantía Base (Solo Hardware)',
    pendingDispatch: false,
    addressVerified: true,
    accessibilityShort: 'Andén con rampa electro-hidráulica • Caseta de seguridad con lector audible',
    accessibilityChecklist: [
      'Andén #4 con rampa electro-hidráulica',
      'Caseta de seguridad con lector audible',
      'Casco y chaleco requeridos en patio',
    ],
    syncStatus: 'Sin servicio preventivo',
    syncPulse: false,
    capacityPct: '81.5%',
    sensorOnlinePct: '98.9% Online',
    firmware: 'Firmware v3.4.0 Estable',
    opportunity:
      'Ciclo de compactación hidráulica con más de 1,400 ciclos semanales. Proponer diagnóstico puntual de presión y engrase preventivo.',
    opportunityAddon: '+ Kit Hidráulico Heavy',
    interactions: [
      {
        icon: 'inventory_2',
        tone: 'text-secondary',
        title: 'Alta de 10 Smart Bins Industrial 360L',
        meta: '03 Oct, 10:15 hrs • Ventas B2B',
      },
    ],
  },
];



const INITIAL_PURCHASE_ORDERS = [
  {
    code: 'PO-2024-0891',
    item: 'Servomotores de Compuerta 25Nm',
    qty: '50 unidades',
    supplier: 'Precision Mechatronics GmbH',
    date: '14 Oct, 2024',
    status: 'En Producción',
    statusType: 'warn',
    actionLabel: 'Ver Factura & SLA',
  },
  {
    code: 'PO-2024-0892',
    item: 'Batería LiFePO4 24V 40Ah',
    qty: '50 unidades',
    supplier: 'VoltCycle Energy Corp',
    date: '10 Oct, 2024',
    status: 'Despacho Aduanal',
    statusType: 'transit',
    actionLabel: 'Rastreo Naviero',
  },
  {
    code: 'PO-2024-0888',
    item: 'Smart Bin IA Industrial (Chasis & Sensores)',
    qty: '20 unidades',
    supplier: 'Ecosphere Advanced Hardware Lab',
    date: '02 Oct, 2024',
    status: 'Completada • Recibida',
    statusType: 'ok',
    actionLabel: 'Auditoría de Entrada',
  },
];

const BI_DATA = {
  '30d': {
    label: 'Últimos 30 Días',
    masa: '384.6',
    masaTrend: '+18.4% vs mes anterior',
    co2: '219.4',
    co2Desc: 'Equivale a 84,200 km de transporte fósil evitado',
    pureza: '98.7%',
    purezaDesc: 'Solo 1.3% de contaminación cruzada',
    valor: '$1.36M',
    fractions: [
      { name: 'Plásticos PET & Termoplásticos', ton: '142.2 Ton', pct: 37, dot: 'bg-secondary', bar: 'bg-secondary' },
      { name: 'Materia Orgánica & Compost', ton: '118.0 Ton', pct: 31, dot: 'bg-primary', bar: 'bg-primary' },
      { name: 'Papel, Cartón & Celulosa', ton: '75.8 Ton', pct: 20, dot: 'bg-tertiary-container', bar: 'bg-tertiary-container' },
      { name: 'Aluminio & Metales Ligeros', ton: '48.6 Ton', pct: 12, dot: 'bg-outline', bar: 'bg-outline' },
    ],
    precision: '99.2%',
    trees: '3,420 Árboles',
    water: '480,000 Litros',
    energy: '89,200 kWh',
    circularity: '94.6/100',
  },
  trim: {
    label: 'Trimestre Actual',
    masa: '1,148.2',
    masaTrend: '+21.2% vs trimestre anterior',
    co2: '654.8',
    co2Desc: 'Equivale a 251,400 km de transporte fósil evitado',
    pureza: '98.9%',
    purezaDesc: 'Solo 1.1% de contaminación cruzada',
    valor: '$4.08M',
    fractions: [
      { name: 'Plásticos PET & Termoplásticos', ton: '436.3 Ton', pct: 38, dot: 'bg-secondary', bar: 'bg-secondary' },
      { name: 'Materia Orgánica & Compost', ton: '344.5 Ton', pct: 30, dot: 'bg-primary', bar: 'bg-primary' },
      { name: 'Papel, Cartón & Celulosa', ton: '229.6 Ton', pct: 20, dot: 'bg-tertiary-container', bar: 'bg-tertiary-container' },
      { name: 'Aluminio & Metales Ligeros', ton: '137.8 Ton', pct: 12, dot: 'bg-outline', bar: 'bg-outline' },
    ],
    precision: '99.3%',
    trees: '10,210 Árboles',
    water: '1,430,000 Litros',
    energy: '266,800 kWh',
    circularity: '95.2/100',
  },
  year: {
    label: 'Año Completo 2024',
    masa: '4,612.8',
    masaTrend: '+26.7% vs año anterior',
    co2: '2,631.0',
    co2Desc: 'Equivale a 1,010,000 km de transporte fósil evitado',
    pureza: '99.1%',
    purezaDesc: 'Solo 0.9% de contaminación cruzada',
    valor: '$16.42M',
    fractions: [
      { name: 'Plásticos PET & Termoplásticos', ton: '1,798.9 Ton', pct: 39, dot: 'bg-secondary', bar: 'bg-secondary' },
      { name: 'Materia Orgánica & Compost', ton: '1,337.7 Ton', pct: 29, dot: 'bg-primary', bar: 'bg-primary' },
      { name: 'Papel, Cartón & Celulosa', ton: '922.6 Ton', pct: 20, dot: 'bg-tertiary-container', bar: 'bg-tertiary-container' },
      { name: 'Aluminio & Metales Ligeros', ton: '553.6 Ton', pct: 12, dot: 'bg-outline', bar: 'bg-outline' },
    ],
    precision: '99.4%',
    trees: '41,040 Árboles',
    water: '5,760,000 Litros',
    energy: '1,070,400 kWh',
    circularity: '96.1/100',
  },
};

// ============================================================================
// 4. ESTADO CENTRAL DE LA APLICACIÓN
// ============================================================================

const appState = {
  route: 'dashboard',
  highContrast: false,
  largeText: false,
  screenReader: false,
  unreadAlerts: new Set(TELEMETRY_ALERTS.map((a) => a.id)),

  // Dashboard
  dashboardPeriod: 'mes',
  dashboardSelectedStates: [],
  dashboardStateFilter: 'all',
  dashboardStateSearch: '',
  charts: {
    states: null,
    revenue: null,
    units: null,
  },

  // CRM & ERP
  clients: [...INITIAL_CRM_CLIENTS],
  selectedClientId: 'CL-9021',
  crmFilter: 'all',
  crmPage: 1,
  hardwareInventory: [...INITIAL_HARDWARE_INVENTORY],
  purchaseOrders: [...INITIAL_PURCHASE_ORDERS],

  // Catálogo
  diagramStep: 1,
  catalogConfig: {
    modelKey: 'enterprise',
    units: 1,
    maintenancePerUnit: 0,
    maintenanceName: 'Solo Hardware ($0 MXN)',
    finish: 'Verde Industrial / Antracita',
    connectivity: 'WiFi 6E Corporativo + Ethernet PoE',
    deliveryAddress: '',
  },

  // Checkout
  checkout: {
    step: 1,
    fullname: 'Valeria Santoro Moncloa',
    email: 'v.santoro@ecologix-latam.org',
    phone: '+52 55 4892 0184',
    commPref: 'standard-email',
    address: 'Av. Reforma 4250, Parque Industrial Tecnológico Norte',
    city: 'CDMX',
    zip: '06500',
    schedule: 'afternoon',
    notes: 'Muelle de carga posterior por calle paralela con rampa de descarga de 2.20m de ancho. Notificar a seguridad 15 minutos antes.',
    modelKey: 'enterprise',
    qty: 2,
    finish: 'carbon',
    partition: 'tri',
    serviceIncluded: false,
    shippingCost: 900,
    quoteSavedId: null,
  },

  // Mantenimiento
  maintBilling: 'anual',
  partsCart: [],
  lastRepairTicket: null,

  // BI
  biPeriod: '30d',
};

window.ecosphereState = appState;

// ============================================================================
// 5. ACCESIBILIDAD, SHELL, TOASTS & MODALES
// ============================================================================

function speakText(text) {
  if (!appState.screenReader || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-MX';
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Silenciar si el navegador bloquea síntesis automática
  }
}

function showToast(title, message = '', tone = 'primary') {
  const root = document.getElementById('app-toast-root');
  if (!root) return;

  const badgeColors =
    tone === 'tertiary'
      ? 'bg-tertiary text-on-tertiary'
      : tone === 'secondary'
      ? 'bg-secondary text-on-secondary'
      : 'bg-primary text-on-primary';

  const iconName =
    tone === 'tertiary' ? 'warning' : tone === 'secondary' ? 'info' : 'check_circle';

  const toast = document.createElement('div');
  toast.className =
    'pointer-events-auto bg-surface-container-lowest border border-outline-variant/40 rounded-xl shadow-lg p-3.5 flex items-start gap-3 transition-all duration-200';
  toast.innerHTML = `
    <div class="w-8 h-8 rounded-lg ${badgeColors} flex items-center justify-center shrink-0">
      <span class="material-symbols-outlined text-lg">${iconName}</span>
    </div>
    <div class="flex-1 min-w-0">
      <p class="font-label-lg text-on-surface leading-tight">${escapeHtml(title)}</p>
      ${message ? `<p class="font-body-sm text-on-surface-variant mt-0.5">${escapeHtml(message)}</p>` : ''}
    </div>
    <button type="button" class="text-on-surface-variant hover:text-on-surface p-1 rounded cursor-pointer" aria-label="Cerrar notificación">
      <span class="material-symbols-outlined text-base">close</span>
    </button>
  `;

  toast.querySelector('button').addEventListener('click', () => toast.remove());
  root.appendChild(toast);
  speakText(`${title}. ${message}`);

  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 4500);
}

function openModal(title, bodyHtml, footerHtml = '') {
  const root = document.getElementById('app-modal-root');
  if (!root) return;
  root.innerHTML = `
    <div id="active-modal-backdrop" class="fixed inset-0 z-50 flex items-center justify-center bg-on-background/60 backdrop-blur-sm p-4" role="dialog" aria-modal="true" aria-labelledby="modal-title-heading">
      <div class="bg-surface-container-lowest max-w-lg w-full rounded-2xl shadow-xl border border-outline-variant/40 p-space-lg flex flex-col gap-space-md max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between gap-space-sm">
          <h3 id="modal-title-heading" class="font-headline-sm text-on-surface">${escapeHtml(title)}</h3>
          <button type="button" id="modal-close-x" class="h-8 w-8 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer" aria-label="Cerrar ventana">
            <span class="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
        <div class="font-body-md text-on-surface-variant">${bodyHtml}</div>
        ${footerHtml ? `<div class="flex items-center justify-end gap-space-sm pt-space-xs">${footerHtml}</div>` : ''}
      </div>
    </div>
  `;

  const backdrop = document.getElementById('active-modal-backdrop');
  const closeBtn = document.getElementById('modal-close-x');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
  }
}

function closeModal() {
  const root = document.getElementById('app-modal-root');
  if (root) root.innerHTML = '';
}

function applyAccessibilityClasses() {
  const html = document.documentElement;
  html.classList.toggle('dark', appState.highContrast);
  html.classList.toggle('high-contrast', appState.highContrast);
  html.classList.toggle('large-text', appState.largeText);

  const btnContrast = document.getElementById('btn-high-contrast');
  const btnLarge = document.getElementById('btn-large-text');
  const btnReader = document.getElementById('btn-screen-reader');

  if (btnContrast) {
    btnContrast.setAttribute('aria-pressed', String(appState.highContrast));
    btnContrast.className = appState.highContrast
      ? 'h-8 w-8 flex items-center justify-center rounded-lg bg-primary text-on-primary transition-colors cursor-pointer shadow-sm'
      : 'h-8 w-8 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer';
  }
  if (btnLarge) {
    btnLarge.setAttribute('aria-pressed', String(appState.largeText));
    btnLarge.className = appState.largeText
      ? 'h-8 w-8 flex items-center justify-center rounded-lg bg-secondary text-on-secondary transition-colors cursor-pointer shadow-sm'
      : 'h-8 w-8 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer';
  }
  if (btnReader) {
    btnReader.setAttribute('aria-pressed', String(appState.screenReader));
    btnReader.className = appState.screenReader
      ? 'h-8 w-8 flex items-center justify-center rounded-lg bg-primary text-on-primary transition-colors cursor-pointer shadow-sm'
      : 'h-8 w-8 flex items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer';
  }
}

function toggleHighContrast() {
  appState.highContrast = !appState.highContrast;
  applyAccessibilityClasses();
  if (appState.route === 'dashboard') {
    refreshDashboardChartTheme();
  }
  showToast(
    appState.highContrast ? 'Alto Contraste Oscuro Activado' : 'Tema Claro Corporativo Restaurado',
    appState.highContrast
      ? 'Tema oscuro WCAG AAA aplicado en toda la plataforma.'
      : 'Paleta clara estándar de Ecosphere activa.',
    appState.highContrast ? 'primary' : 'secondary'
  );
}

function toggleLargeText() {
  appState.largeText = !appState.largeText;
  applyAccessibilityClasses();
  showToast(
    appState.largeText ? 'Texto Ampliado (+15%)' : 'Tamaño de Texto Estándar',
    'Escala tipográfica actualizada en toda la interfaz.',
    'secondary'
  );
}

function toggleScreenReader() {
  appState.screenReader = !appState.screenReader;
  applyAccessibilityClasses();
  if (appState.screenReader) {
    showToast(
      'Lector de Pantalla Asistido Activado',
      'Se leerán en voz alta los cambios de vista y notificaciones.',
      'primary'
    );
  } else {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    showToast('Lector de Pantalla Desactivado', '', 'secondary');
  }
}

function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  if (!nav) return;

  nav.innerHTML = NAV_ITEMS.map((item) => {
    const active = appState.route === item.id;
    const classes = active
      ? 'flex items-center gap-space-md px-space-md py-space-sm rounded-lg transition-colors bg-primary-container text-on-primary-container font-title-md cursor-pointer text-left w-full'
      : 'flex items-center gap-space-md px-space-md py-space-sm rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors font-body-md cursor-pointer text-left w-full';
    const iconColor = active ? 'text-on-primary-container' : 'text-secondary';

    return `
      <button
        type="button"
        data-route="${item.id}"
        ${active ? 'aria-current="page"' : ''}
        class="${classes}"
      >
        <span class="material-symbols-outlined ${iconColor} text-xl">${item.icon}</span>
        <span>${escapeHtml(item.label)}</span>
      </button>
    `;
  }).join('');

  nav.querySelectorAll('button[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigateTo(btn.getAttribute('data-route'));
    });
  });
}

function navigateTo(routeId) {
  if (!routeId) return;
  if (appState.route !== routeId) {
    destroyDashboardCharts();
  }
  appState.route = routeId;
  closeMobileSidebar();
  renderApp();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  const navItem = NAV_ITEMS.find((n) => n.id === routeId);
  if (navItem) speakText(`Vista actual: ${navItem.label}`);
}

function openMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('mobile-backdrop');
  if (sidebar) sidebar.classList.remove('-translate-x-full');
  if (backdrop) backdrop.classList.remove('hidden');
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('mobile-backdrop');
  if (sidebar) sidebar.classList.add('-translate-x-full');
  if (backdrop) backdrop.classList.add('hidden');
}

function renderNotificationsPopover() {
  const popover = document.getElementById('notifications-popover');
  const badgeBtn = document.getElementById('btn-notifications');
  if (!popover) return;

  const unreadCount = appState.unreadAlerts.size;
  if (badgeBtn) {
    const dot = badgeBtn.querySelector('span:last-child');
    if (dot) dot.classList.toggle('hidden', unreadCount === 0);
  }

  popover.innerHTML = `
    <div class="flex items-center justify-between pb-2 mb-2 border-b border-surface-variant">
      <span class="font-label-lg text-on-surface">Telemetría &amp; Alertas (${unreadCount})</span>
      <button type="button" id="mark-all-read-btn" class="font-label-sm text-secondary hover:text-primary cursor-pointer">
        Marcar leídas
      </button>
    </div>
    <div class="flex flex-col gap-2 max-h-72 overflow-y-auto">
      ${TELEMETRY_ALERTS.map((alert) => {
        const unread = appState.unreadAlerts.has(alert.id);
        return `
          <button type="button" data-alert-route="${alert.route}" data-alert-id="${alert.id}" class="text-left p-2.5 rounded-lg ${
          unread ? 'bg-surface-container-low' : 'bg-transparent opacity-75'
        } hover:bg-surface-container transition-colors cursor-pointer">
            <div class="flex items-center justify-between gap-2">
              <span class="font-label-md text-on-surface">${escapeHtml(alert.title)}</span>
              ${unread ? '<span class="w-2 h-2 rounded-full bg-primary shrink-0"></span>' : ''}
            </div>
            <p class="font-body-sm text-on-surface-variant mt-0.5">${escapeHtml(alert.detail)}</p>
            <span class="font-label-sm text-outline block mt-1">${escapeHtml(alert.time)}</span>
          </button>
        `;
      }).join('')}
    </div>
  `;

  const markBtn = document.getElementById('mark-all-read-btn');
  if (markBtn) {
    markBtn.addEventListener('click', () => {
      appState.unreadAlerts.clear();
      renderNotificationsPopover();
    });
  }

  popover.querySelectorAll('button[data-alert-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.unreadAlerts.delete(btn.getAttribute('data-alert-id'));
      popover.classList.add('hidden');
      navigateTo(btn.getAttribute('data-alert-route'));
    });
  });
}

function renderProfilePopover() {
  const popover = document.getElementById('profile-popover');
  if (!popover) return;

  popover.innerHTML = `
    <div class="pb-2 mb-2 border-b border-surface-variant">
      <p class="font-title-md text-on-surface">Elena Domínguez</p>
      <p class="font-body-sm text-on-surface-variant">elena.dominguez@ecosphere.mx</p>
      <span class="inline-block mt-1 px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm">
        Sesión Verificada • Operación Central
      </span>
    </div>
    <div class="flex flex-col gap-1">
      <button type="button" data-profile-route="dashboard" class="w-full text-left px-2.5 py-2 rounded-lg hover:bg-surface-container text-on-surface font-body-sm flex items-center gap-2 cursor-pointer">
        <span class="material-symbols-outlined text-base text-secondary">dashboard</span>
        <span>Ir al Dashboard Ejecutivo</span>
      </button>
      <button type="button" data-profile-route="crm-ventas" class="w-full text-left px-2.5 py-2 rounded-lg hover:bg-surface-container text-on-surface font-body-sm flex items-center gap-2 cursor-pointer">
        <span class="material-symbols-outlined text-base text-secondary">group_work</span>
        <span>Consola CRM &amp; ERP</span>
      </button>
      <button type="button" id="profile-contrast-shortcut" class="w-full text-left px-2.5 py-2 rounded-lg hover:bg-surface-container text-on-surface font-body-sm flex items-center gap-2 cursor-pointer">
        <span class="material-symbols-outlined text-base text-primary">contrast</span>
        <span>${appState.highContrast ? 'Desactivar' : 'Activar'} Alto Contraste Oscuro</span>
      </button>
    </div>
  `;

  popover.querySelectorAll('button[data-profile-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      popover.classList.add('hidden');
      navigateTo(btn.getAttribute('data-profile-route'));
    });
  });

  const contrastShortcut = document.getElementById('profile-contrast-shortcut');
  if (contrastShortcut) {
    contrastShortcut.addEventListener('click', () => {
      popover.classList.add('hidden');
      toggleHighContrast();
    });
  }
}

function handleGlobalSearch(query) {
  const resultsBox = document.getElementById('global-search-results');
  if (!resultsBox) return;

  const q = query.trim().toLowerCase();
  if (!q) {
    resultsBox.classList.add('hidden');
    resultsBox.innerHTML = '';
    return;
  }

  const matches = [];
  appState.clients.forEach((c) => {
    if (
      c.name.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.address.toLowerCase().includes(q)
    ) {
      matches.push({
        type: 'Cliente CRM',
        title: c.name,
        subtitle: `${c.id} • ${c.binsCount} Smart Bins`,
        icon: 'corporate_fare',
        action: () => {
          appState.selectedClientId = c.id;
          navigateTo('crm-ventas');
        },
      });
    }
  });

  Object.values(CATALOG_MODELS).forEach((m) => {
    if (m.name.toLowerCase().includes(q) || m.sku.toLowerCase().includes(q)) {
      matches.push({
        type: 'Modelo Hardware',
        title: m.name,
        subtitle: `${m.sku} • ${formatMXN(m.price, 0)}`,
        icon: 'inventory_2',
        action: () => {
          appState.catalogConfig.modelKey = m.key;
          navigateTo('catalogo-smart-bin-ia');
        },
      });
    }
  });

  SPARE_PARTS_CATALOG.forEach((p) => {
    if (p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) {
      matches.push({
        type: 'Repuesto Original',
        title: p.name,
        subtitle: `${p.sku} • ${formatMXN(p.price, 0)}`,
        icon: 'build_circle',
        action: () => navigateTo('servicios-de-mantenimiento'),
      });
    }
  });

  appState.purchaseOrders.forEach((po) => {
    if (po.code.toLowerCase().includes(q) || po.item.toLowerCase().includes(q)) {
      matches.push({
        type: 'Orden ERP',
        title: `${po.code} — ${po.item}`,
        subtitle: `${po.supplier} • ${po.status}`,
        icon: 'shopping_cart',
        action: () => navigateTo('crm-ventas'),
      });
    }
  });

  resultsBox.classList.remove('hidden');
  if (matches.length === 0) {
    resultsBox.innerHTML = `<p class="p-3 font-body-sm text-on-surface-variant">Sin coincidencias para "${escapeHtml(query)}".</p>`;
    return;
  }

  resultsBox.innerHTML = matches
    .slice(0, 7)
    .map(
      (m, idx) => `
      <button type="button" data-search-idx="${idx}" class="w-full text-left p-2.5 rounded-lg hover:bg-surface-container-low flex items-center gap-3 cursor-pointer transition-colors">
        <span class="material-symbols-outlined text-secondary text-xl">${m.icon}</span>
        <div class="min-w-0 flex-1">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label-lg text-on-surface truncate">${escapeHtml(m.title)}</span>
            <span class="font-label-sm text-primary shrink-0">${escapeHtml(m.type)}</span>
          </div>
          <p class="font-body-sm text-on-surface-variant truncate">${escapeHtml(m.subtitle)}</p>
        </div>
      </button>
    `
    )
    .join('');

  resultsBox.querySelectorAll('button[data-search-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-search-idx'));
      resultsBox.classList.add('hidden');
      matches[idx].action();
    });
  });
}

// ============================================================================
// 6. VISTA 1: DASHBOARD EJECUTIVO (3 KPIs + 32 ESTADOS DE MÉXICO)
// ============================================================================

function getChartThemePalette() {
  if (appState.highContrast) {
    return {
      text: '#f8fafc',
      grid: '#2c3b4a',
      tooltipBg: '#090d12',
      tooltipTitle: '#f8fafc',
      tooltipBody: '#dce6f2',
      stateBar: '#34d399',
      stateHover: '#6ee7b7',
      revenueBars: ['#34d399', '#10b981', '#7dd3fc', '#38bdf8', '#fcd34d'],
      unitsBars: ['#7dd3fc', '#38bdf8', '#34d399', '#10b981', '#fcd34d'],
    };
  }
  return {
    text: '#404943',
    grid: '#e5e8ee',
    tooltipBg: '#181c20',
    tooltipTitle: '#ffffff',
    tooltipBody: '#eef1f6',
    stateBar: '#2d6a4f',
    stateHover: '#0f5238',
    revenueBars: ['#2d6a4f', '#0f5238', '#386380', '#1d4b67', '#775b06'],
    unitsBars: ['#386380', '#1d4b67', '#2d6a4f', '#0f5238', '#775b06'],
  };
}

function destroyDashboardCharts() {
  Object.keys(appState.charts).forEach((k) => {
    if (appState.charts[k]) {
      appState.charts[k].destroy();
      appState.charts[k] = null;
    }
  });
}

function normalizeSearchText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getFilteredDashboardStates(dataset) {
  let list = [...dataset.states];
  if (appState.dashboardSelectedStates.length > 0) {
    const selectedSet = new Set(appState.dashboardSelectedStates);
    list = list.filter((s) => selectedSet.has(s.name)).sort((a, b) => b.value - a.value);
  } else if (appState.dashboardStateFilter === 'top5') {
    list = list.sort((a, b) => b.value - a.value).slice(0, 5);
  } else if (appState.dashboardStateFilter === 'bottom5') {
    list = list.sort((a, b) => a.value - b.value).slice(0, 5);
  } else {
    list = list.sort((a, b) => b.value - a.value);
  }
  return list;
}

function refreshDashboardChartTheme() {
  if (appState.route !== 'dashboard') return;
  const palette = getChartThemePalette();
  Chart.defaults.color = palette.text;

  const { states, revenue, units } = appState.charts;
  if (states) {
    states.data.datasets[0].backgroundColor = palette.stateBar;
    states.data.datasets[0].hoverBackgroundColor = palette.stateHover;
    states.options.scales.x.ticks.color = palette.text;
    states.options.scales.y.ticks.color = palette.text;
    states.options.scales.y.grid.color = palette.grid;
    states.options.plugins.tooltip.backgroundColor = palette.tooltipBg;
    states.options.plugins.tooltip.titleColor = palette.tooltipTitle;
    states.options.plugins.tooltip.bodyColor = palette.tooltipBody;
    states.update();
  }
  if (revenue) {
    revenue.data.datasets[0].backgroundColor = palette.revenueBars;
    revenue.options.scales.x.ticks.color = palette.text;
    revenue.options.scales.y.ticks.color = palette.text;
    revenue.options.scales.x.grid.color = palette.grid;
    revenue.options.plugins.tooltip.backgroundColor = palette.tooltipBg;
    revenue.options.plugins.tooltip.titleColor = palette.tooltipTitle;
    revenue.options.plugins.tooltip.bodyColor = palette.tooltipBody;
    revenue.update();
  }
  if (units) {
    units.data.datasets[0].backgroundColor = palette.unitsBars;
    units.options.scales.x.ticks.color = palette.text;
    units.options.scales.y.ticks.color = palette.text;
    units.options.scales.y.grid.color = palette.grid;
    units.options.plugins.tooltip.backgroundColor = palette.tooltipBg;
    units.options.plugins.tooltip.titleColor = palette.tooltipTitle;
    units.options.plugins.tooltip.bodyColor = palette.tooltipBody;
    units.update();
  }
}

function renderStateMultiSelectChecklist() {
  const checklist = document.getElementById('state-checklist');
  if (!checklist) return;

  const dataset = DASHBOARD_DATA[appState.dashboardPeriod];
  const salesMap = Object.fromEntries(dataset.states.map((s) => [s.name, s.value]));
  const selectedSet = new Set(appState.dashboardSelectedStates);
  const query = normalizeSearchText(appState.dashboardStateSearch);
  const matchingStates = ALL_32_STATE_NAMES.filter((name) =>
    normalizeSearchText(name).includes(query)
  );

  if (matchingStates.length === 0) {
    checklist.innerHTML = `<p class="p-3 font-body-sm text-on-surface-variant text-center">No se encontraron estados para "${escapeHtml(
      appState.dashboardStateSearch
    )}".</p>`;
    return;
  }

  checklist.innerHTML = matchingStates
    .map((name) => {
      const checked = selectedSet.has(name);
      const val = salesMap[name] || 0;
      return `
      <label class="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg hover:bg-surface-container-low cursor-pointer transition-colors ${
        checked ? 'bg-secondary-fixed/40' : ''
      }">
        <span class="flex items-center gap-2 min-w-0">
          <input
            type="checkbox"
            class="state-checkbox h-4 w-4 accent-primary rounded cursor-pointer shrink-0"
            value="${escapeHtml(name)}"
            ${checked ? 'checked' : ''}
          />
          <span class="font-body-sm text-on-surface font-medium truncate">${escapeHtml(name)}</span>
        </span>
        <span class="font-mono text-[11px] text-on-surface-variant shrink-0 tabular-nums">${formatMXN(
          val,
          0
        )}</span>
      </label>
    `;
    })
    .join('');

  checklist.querySelectorAll('.state-checkbox').forEach((chk) => {
    chk.addEventListener('change', (e) => {
      const stateName = e.target.value;
      const set = new Set(appState.dashboardSelectedStates);
      if (e.target.checked) {
        set.add(stateName);
      } else {
        set.delete(stateName);
      }
      appState.dashboardSelectedStates = ALL_32_STATE_NAMES.filter((n) => set.has(n));
      if (appState.dashboardSelectedStates.length > 0) {
        appState.dashboardStateFilter = 'all';
      }
      syncStateFilterControlsUI();
      updateDashboardChartsData();
    });
  });
}

function syncStateFilterControlsUI() {
  const count = appState.dashboardSelectedStates.length;
  const triggerLabel = document.getElementById('state-multiselect-label');
  if (triggerLabel) {
    if (count === 0) {
      triggerLabel.textContent = 'Seleccionar estados (Todos)';
    } else if (count === 1) {
      triggerLabel.textContent = `${appState.dashboardSelectedStates[0]} (1)`;
    } else {
      triggerLabel.textContent = `${count} estados seleccionados`;
    }
  }

  const clearBtn = document.getElementById('state-clear-btn');
  if (clearBtn) {
    clearBtn.disabled = count === 0;
    clearBtn.classList.toggle('opacity-50', count === 0);
  }

  document.querySelectorAll('.state-filter-btn').forEach((b) => {
    const filterId = b.getAttribute('data-state-filter');
    const isActive = count === 0 && appState.dashboardStateFilter === filterId;
    b.className = isActive
      ? 'state-filter-btn px-space-sm py-space-xs rounded-lg font-label-md transition-all cursor-pointer bg-secondary text-on-secondary shadow-sm'
      : 'state-filter-btn px-space-sm py-space-xs rounded-lg font-label-md transition-all cursor-pointer text-on-surface-variant hover:text-on-surface';
  });

  const chipsContainer = document.getElementById('selected-states-chips');
  if (chipsContainer) {
    if (count === 0) {
      chipsContainer.classList.add('hidden');
      chipsContainer.innerHTML = '';
    } else {
      chipsContainer.classList.remove('hidden');
      chipsContainer.innerHTML = `
        <span class="font-label-sm text-on-surface-variant mr-1">Estados filtrados (${count}):</span>
        ${appState.dashboardSelectedStates
          .map(
            (name) => `
          <button
            type="button"
            data-remove-state="${escapeHtml(name)}"
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm hover:opacity-85 transition-opacity cursor-pointer"
            aria-label="Quitar ${escapeHtml(name)} del filtro"
          >
            <span>${escapeHtml(name)}</span>
            <span class="material-symbols-outlined text-xs">close</span>
          </button>
        `
          )
          .join('')}
        <button
          type="button"
          id="chips-clear-all-btn"
          class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label-sm transition-colors cursor-pointer"
        >
          <span>Limpiar filtro</span>
        </button>
      `;

      chipsContainer.querySelectorAll('button[data-remove-state]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const toRemove = btn.getAttribute('data-remove-state');
          appState.dashboardSelectedStates = appState.dashboardSelectedStates.filter(
            (s) => s !== toRemove
          );
          syncStateFilterControlsUI();
          renderStateMultiSelectChecklist();
          updateDashboardChartsData();
        });
      });

      document.getElementById('chips-clear-all-btn')?.addEventListener('click', () => {
        appState.dashboardSelectedStates = [];
        appState.dashboardStateFilter = 'all';
        syncStateFilterControlsUI();
        renderStateMultiSelectChecklist();
        updateDashboardChartsData();
      });
    }
  }
}

function updateDashboardChartsData() {
  const dataset = DASHBOARD_DATA[appState.dashboardPeriod];
  const filteredStates = getFilteredDashboardStates(dataset);
  const visibleSum = filteredStates.reduce((acc, s) => acc + s.value, 0);

  const countNote = document.getElementById('states-visible-count');
  if (countNote) {
    countNote.textContent =
      filteredStates.length === 32
        ? 'Mostrando los 32 estados de México'
        : `Mostrando ${filteredStates.length} ${filteredStates.length === 1 ? 'estado' : 'estados'} de México`;
  }

  const subtotalBadge = document.getElementById('states-subtotal-badge');
  if (subtotalBadge) {
    subtotalBadge.textContent = `Suma visible: ${formatMXN(visibleSum, 0)}`;
  }

  const productProfitBadge = document.getElementById('product-profit-total-badge');
  if (productProfitBadge) {
    productProfitBadge.textContent = `Total neto: ${dataset.kpis.ganancias}`;
  }

  const productUnitsBadge = document.getElementById('product-units-total-badge');
  if (productUnitsBadge) {
    productUnitsBadge.textContent = `Total: ${dataset.kpis.unidades} u.`;
  }

  const kpiGanancias = document.getElementById('kpi-ganancias');
  const kpiGananciasSub = document.getElementById('kpi-ganancias-sub');
  const kpiGananciasBadge = document.getElementById('kpi-ganancias-badge');
  const kpiUnidades = document.getElementById('kpi-unidades');
  const kpiUnidadesSub = document.getElementById('kpi-unidades-sub');
  const kpiUnidadesBadge = document.getElementById('kpi-unidades-badge');
  const kpiMargen = document.getElementById('kpi-margen');
  const kpiMargenSub = document.getElementById('kpi-margen-sub');
  const kpiMargenBadge = document.getElementById('kpi-margen-badge');

  if (kpiGanancias) kpiGanancias.textContent = dataset.kpis.ganancias;
  if (kpiGananciasSub) kpiGananciasSub.textContent = dataset.kpis.gananciasSub;
  if (kpiGananciasBadge) {
    kpiGananciasBadge.innerHTML = `<span class="material-symbols-outlined text-sm">trending_up</span>${escapeHtml(
      dataset.kpis.gananciasBadge
    )}`;
  }
  if (kpiUnidades) kpiUnidades.textContent = dataset.kpis.unidades;
  if (kpiUnidadesSub) kpiUnidadesSub.textContent = dataset.kpis.unidadesSub;
  if (kpiUnidadesBadge) {
    kpiUnidadesBadge.innerHTML = `<span class="material-symbols-outlined text-sm">arrow_upward</span>${escapeHtml(
      dataset.kpis.unidadesBadge
    )}`;
  }
  if (kpiMargen) kpiMargen.textContent = dataset.kpis.margen;
  if (kpiMargenSub) kpiMargenSub.textContent = dataset.kpis.margenSub;
  if (kpiMargenBadge) {
    kpiMargenBadge.innerHTML = `<span class="material-symbols-outlined text-sm">verified</span>${escapeHtml(
      dataset.kpis.margenBadge
    )}`;
  }

  if (appState.charts.states) {
    const compactLabelMode = filteredStates.length <= 8;
    appState.charts.states.data.labels = filteredStates.map((s) => s.name);
    appState.charts.states.data.datasets[0].data = filteredStates.map((s) => s.value);
    appState.charts.states.options.scales.x.ticks.maxRotation = compactLabelMode ? 0 : 55;
    appState.charts.states.options.scales.x.ticks.minRotation = compactLabelMode ? 0 : 45;
    appState.charts.states.update();
  }
  if (appState.charts.revenue) {
    appState.charts.revenue.data.labels = dataset.products.labels;
    appState.charts.revenue.data.datasets[0].data = dataset.products.revenue;
    appState.charts.revenue.update();
  }
  if (appState.charts.units) {
    appState.charts.units.data.labels = dataset.products.labels;
    appState.charts.units.data.datasets[0].data = dataset.products.units;
    appState.charts.units.update();
  }
}

function renderDashboardView(container) {
  destroyDashboardCharts();
  const dataset = DASHBOARD_DATA[appState.dashboardPeriod];
  const palette = getChartThemePalette();
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = palette.text;

  container.innerHTML = `
    <div class="flex flex-col w-full gap-space-xl">
      <!-- Encabezado de página -->
      <section class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
        <div class="flex flex-col gap-space-xs min-w-0">
          <div class="inline-flex items-center gap-space-xs self-start px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm uppercase tracking-wider">
            <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
            <span>INTELIGENCIA COMERCIAL • ESTADÍSTICAS DE VENTAS</span>
          </div>
          <h1 class="font-headline-lg text-on-surface tracking-tight">
            Dashboard Ejecutivo de Ventas &amp; Ganancias
          </h1>
          <p class="font-body-md text-on-surface-variant max-w-2xl">
            Monitoreo en tiempo real de ventas brutas, utilidad operativa reconciliada contra costos ERP, colocación de hardware Smart Bin IA y desempeño comercial en las 32 entidades federativas de México.
          </p>
        </div>

        <div aria-label="Filtro global de periodo" class="flex items-center bg-surface-container-lowest p-space-xs rounded-xl shadow-sm self-start lg:self-auto" role="group">
          ${[
            { id: 'mes', label: 'Mes' },
            { id: 'trimestre', label: 'Trimestre' },
            { id: 'anio', label: 'Año' },
          ]
            .map(
              (p) => `
            <button
              type="button"
              data-period="${p.id}"
              class="period-btn px-space-md py-space-sm rounded-lg font-label-lg transition-all cursor-pointer ${
                appState.dashboardPeriod === p.id
                  ? 'bg-primary-container text-on-primary-container shadow-sm'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }"
            >
              ${p.label}
            </button>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Tarjetas de KPI superiores (3 tarjetas en grid: SIN Ticket Promedio) -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <!-- Tarjeta 1: Ganancias Totales -->
        <article class="bg-primary-container text-on-primary-container rounded-xl p-space-lg shadow-md flex flex-col justify-between gap-space-md relative overflow-hidden">
          <div class="flex items-start justify-between gap-space-sm">
            <div class="flex flex-col gap-space-xs">
              <span class="font-label-md text-on-primary-container uppercase tracking-wider">Ganancias Totales</span>
              <span class="font-headline-lg text-on-primary-container tracking-tight tabular-nums" id="kpi-ganancias">${escapeHtml(
                dataset.kpis.ganancias
              )}</span>
              <span class="font-label-sm text-on-primary-container/90" id="kpi-ganancias-sub">${escapeHtml(
                dataset.kpis.gananciasSub
              )}</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary shrink-0">
              <span class="material-symbols-outlined text-xl">payments</span>
            </div>
          </div>
          <div class="flex items-center justify-between gap-space-sm">
            <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-primary text-on-primary font-label-sm" id="kpi-ganancias-badge">
              <span class="material-symbols-outlined text-sm">trending_up</span>${escapeHtml(
                dataset.kpis.gananciasBadge
              )}
            </span>
          </div>
        </article>

        <!-- Tarjeta 2: Unidades Vendidas -->
        <article class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between gap-space-md">
          <div class="flex items-start justify-between gap-space-sm">
            <div class="flex flex-col gap-space-xs">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">Unidades Vendidas</span>
              <span class="font-headline-lg text-on-surface tracking-tight tabular-nums" id="kpi-unidades">${escapeHtml(
                dataset.kpis.unidades
              )}</span>
              <span class="font-label-sm text-on-surface-variant" id="kpi-unidades-sub">${escapeHtml(
                dataset.kpis.unidadesSub
              )}</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-xl">inventory_2</span>
            </div>
          </div>
          <div class="flex items-center justify-between gap-space-sm">
            <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm" id="kpi-unidades-badge">
              <span class="material-symbols-outlined text-sm">arrow_upward</span>${escapeHtml(
                dataset.kpis.unidadesBadge
              )}
            </span>
          </div>
        </article>

        <!-- Tarjeta 3: Margen Operativo -->
        <article class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between gap-space-md">
          <div class="flex items-start justify-between gap-space-sm">
            <div class="flex flex-col gap-space-xs">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">Margen Operativo</span>
              <span class="font-headline-lg text-on-surface tracking-tight tabular-nums" id="kpi-margen">${escapeHtml(
                dataset.kpis.margen
              )}</span>
              <span class="font-label-sm text-on-surface-variant" id="kpi-margen-sub">${escapeHtml(
                dataset.kpis.margenSub
              )}</span>
            </div>
            <div class="w-10 h-10 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-xl">analytics</span>
            </div>
          </div>
          <div class="flex items-center justify-between gap-space-sm">
            <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm" id="kpi-margen-badge">
              <span class="material-symbols-outlined text-sm">verified</span>${escapeHtml(
                dataset.kpis.margenBadge
              )}
            </span>
          </div>
        </article>
      </section>

      <!-- Gráfico de columnas: Ventas Totales por Estado de México (32 Estados + Filtro Multi-Estado) -->
      <section class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
        <div class="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
          <div class="flex flex-col gap-space-xs">
            <div class="flex flex-wrap items-center gap-space-sm">
              <h2 class="font-headline-sm text-on-surface">
                Ventas Totales por Estado de México
              </h2>
              <span id="states-visible-count" class="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm">
                Mostrando los 32 estados de México
              </span>
              <span id="states-subtotal-badge" class="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm tabular-nums">
                Suma visible: ${escapeHtml(formatMXN(dataset.totals.totalSales, 0))}
              </span>
            </div>
            <p class="font-body-sm text-on-surface-variant">
              Distribución geográfica de ventas brutas en MXN en las 32 entidades federativas. Selecciona 1 o múltiples estados para comparar.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-space-sm">
            <!-- Selector Multi-Estado -->
            <div class="relative" id="state-multiselect-wrapper">
              <button
                type="button"
                id="state-multiselect-btn"
                aria-expanded="false"
                aria-haspopup="listbox"
                class="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg flex items-center gap-2 shadow-xs border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer transition-colors"
              >
                <span class="material-symbols-outlined text-lg text-secondary">filter_list</span>
                <span id="state-multiselect-label">Seleccionar estados (Todos)</span>
                <span class="material-symbols-outlined text-lg text-on-surface-variant">expand_more</span>
              </button>

              <div
                id="state-multiselect-panel"
                class="hidden absolute left-0 xl:left-auto xl:right-0 mt-2 w-80 max-w-[90vw] bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 p-3 z-40"
              >
                <div class="flex flex-col gap-2 mb-2">
                  <div class="relative flex items-center">
                    <span class="material-symbols-outlined text-base text-outline absolute left-2.5 pointer-events-none">search</span>
                    <input
                      id="state-search-input"
                      type="search"
                      value="${escapeHtml(appState.dashboardStateSearch)}"
                      placeholder="Buscar entre 32 estados..."
                      aria-label="Buscar estado de México"
                      class="w-full h-9 pl-8 pr-3 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline font-body-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                  <div class="flex items-center justify-between gap-2 pt-0.5">
                    <button
                      type="button"
                      id="state-select-visible-btn"
                      class="font-label-sm text-secondary hover:text-primary font-semibold cursor-pointer"
                    >
                      Seleccionar visibles
                    </button>
                    <button
                      type="button"
                      id="state-clear-btn"
                      class="font-label-sm text-on-surface-variant hover:text-on-surface font-semibold cursor-pointer"
                    >
                      Ver todos (Limpiar)
                    </button>
                  </div>
                </div>
                <div id="state-checklist" role="listbox" aria-multiselectable="true" class="flex flex-col gap-0.5 max-h-64 overflow-y-auto pr-1"></div>
              </div>
            </div>

            <div aria-label="Ordenar estados por volumen" class="flex items-center bg-surface-container-low p-space-xs rounded-lg" role="group">
              ${[
                { id: 'all', label: 'Todos' },
                { id: 'top5', label: '5 Más Vendidos' },
                { id: 'bottom5', label: '5 Menos Vendidos' },
              ]
                .map(
                  (f) => `
                <button
                  type="button"
                  data-state-filter="${f.id}"
                  class="state-filter-btn px-space-sm py-space-xs rounded-lg font-label-md transition-all cursor-pointer ${
                    appState.dashboardStateFilter === f.id && appState.dashboardSelectedStates.length === 0
                      ? 'bg-secondary text-on-secondary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }"
                >
                  ${f.label}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div id="selected-states-chips" class="hidden flex flex-wrap items-center gap-1.5 pt-1"></div>

        <div class="w-full h-96 relative">
          <canvas id="statesChart"></canvas>
        </div>
      </section>

      <!-- Fila inferior con 2 gráficas -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <article class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
          <div class="flex items-start justify-between gap-space-sm">
            <div class="flex flex-col gap-space-xs">
              <h2 class="font-headline-sm text-on-surface">Ganancias por Producto</h2>
              <p class="font-body-sm text-on-surface-variant">
                Utilidad neta (ventas menos costo unitario ERP) por línea de hardware y servicio (MXN).
              </p>
            </div>
            <span id="product-profit-total-badge" class="px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm shrink-0 tabular-nums">
              Total neto: ${escapeHtml(dataset.kpis.ganancias)}
            </span>
          </div>
          <div class="w-full h-72 relative">
            <canvas id="productRevenueChart"></canvas>
          </div>
        </article>

        <article class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-lg">
          <div class="flex items-start justify-between gap-space-sm">
            <div class="flex flex-col gap-space-xs">
              <h2 class="font-headline-sm text-on-surface">Unidades Vendidas por Producto</h2>
              <p class="font-body-sm text-on-surface-variant">
                Volumen de colocación por unidad de hardware, póliza de mantenimiento y refacción.
              </p>
            </div>
            <span id="product-units-total-badge" class="px-space-sm py-space-xs rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm shrink-0 tabular-nums">
              Total: ${escapeHtml(dataset.kpis.unidades)} u.
            </span>
          </div>
          <div class="w-full h-72 relative">
            <canvas id="productUnitsChart"></canvas>
          </div>
        </article>
      </section>
    </div>
  `;

  const statesCtx = document.getElementById('statesChart').getContext('2d');
  const revenueCtx = document.getElementById('productRevenueChart').getContext('2d');
  const unitsCtx = document.getElementById('productUnitsChart').getContext('2d');

  appState.charts.states = new Chart(statesCtx, {
    type: 'bar',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Ventas (MXN)',
          data: [],
          backgroundColor: palette.stateBar,
          hoverBackgroundColor: palette.stateHover,
          borderRadius: 5,
          barPercentage: 0.72,
          maxBarThickness: 56,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.tooltipTitle,
          bodyColor: palette.tooltipBody,
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              const totalNat = DASHBOARD_DATA[appState.dashboardPeriod].totals.totalSales;
              const pct = totalNat > 0 ? ((ctx.parsed.y / totalNat) * 100).toFixed(1) : '0.0';
              return ` ${formatMXN(ctx.parsed.y, 0)} (${pct}% nacional)`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: palette.text,
            autoSkip: false,
            maxRotation: 55,
            minRotation: 45,
            font: { size: 11, weight: '500' },
          },
        },
        y: {
          grid: { color: palette.grid },
          border: { display: false },
          ticks: {
            color: palette.text,
            callback: (val) =>
              val >= 1000000
                ? '$' + (val / 1000000).toFixed(1) + 'M'
                : '$' + (val / 1000).toFixed(0) + 'k',
          },
        },
      },
    },
  });

  appState.charts.revenue = new Chart(revenueCtx, {
    type: 'bar',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Ganancia Neta (MXN)',
          data: [],
          backgroundColor: palette.revenueBars,
          borderRadius: 6,
          barPercentage: 0.65,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.tooltipTitle,
          bodyColor: palette.tooltipBody,
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              const pData = DASHBOARD_DATA[appState.dashboardPeriod].products;
              const i = ctx.dataIndex;
              const profit = ctx.parsed.x;
              const sales = pData.sales[i] || 0;
              const cost = pData.costs[i] || 0;
              const margin = (pData.margins[i] || 0).toFixed(1);
              return [
                ` Ganancia neta: ${formatMXN(profit, 0)} (${margin}%)`,
                ` Ventas brutas: ${formatMXN(sales, 0)}`,
                ` Costo ERP/directo: ${formatMXN(cost, 0)}`,
              ];
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: palette.grid },
          border: { display: false },
          ticks: {
            color: palette.text,
            callback: (val) =>
              val >= 1000000
                ? '$' + (val / 1000000).toFixed(1) + 'M'
                : '$' + (val / 1000).toFixed(0) + 'k',
          },
        },
        y: {
          grid: { display: false },
          ticks: { color: palette.text, font: { size: 12, weight: '600' } },
        },
      },
    },
  });

  appState.charts.units = new Chart(unitsCtx, {
    type: 'bar',
    data: {
      labels: [],
      datasets: [
        {
          label: 'Unidades',
          data: [],
          backgroundColor: palette.unitsBars,
          borderRadius: 6,
          barPercentage: 0.58,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: palette.tooltipBg,
          titleColor: palette.tooltipTitle,
          bodyColor: palette.tooltipBody,
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: (ctx) => {
              const totalUnits = DASHBOARD_DATA[appState.dashboardPeriod].totals.totalUnits;
              const share = totalUnits > 0 ? ((ctx.parsed.y / totalUnits) * 100).toFixed(1) : '0.0';
              return ` ${Number(ctx.parsed.y).toLocaleString('es-MX')} unidades (${share}% del total)`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: palette.text, font: { size: 11, weight: '600' } },
        },
        y: {
          grid: { color: palette.grid },
          border: { display: false },
          ticks: {
            color: palette.text,
            callback: (val) => Number(val).toLocaleString('es-MX'),
          },
        },
      },
    },
  });

  renderStateMultiSelectChecklist();
  syncStateFilterControlsUI();
  updateDashboardChartsData();

  container.querySelectorAll('.period-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.dashboardPeriod = btn.getAttribute('data-period');
      container.querySelectorAll('.period-btn').forEach((b) => {
        b.className =
          'period-btn px-space-md py-space-sm rounded-lg font-label-lg transition-all cursor-pointer text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface';
      });
      btn.className =
        'period-btn px-space-md py-space-sm rounded-lg font-label-lg transition-all cursor-pointer bg-primary-container text-on-primary-container shadow-sm';
      renderStateMultiSelectChecklist();
      updateDashboardChartsData();
    });
  });

  container.querySelectorAll('.state-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.dashboardStateFilter = btn.getAttribute('data-state-filter');
      appState.dashboardSelectedStates = [];
      syncStateFilterControlsUI();
      renderStateMultiSelectChecklist();
      updateDashboardChartsData();
    });
  });

  const multiBtn = document.getElementById('state-multiselect-btn');
  const multiPanel = document.getElementById('state-multiselect-panel');
  const searchStatesInput = document.getElementById('state-search-input');
  const selectVisibleBtn = document.getElementById('state-select-visible-btn');
  const clearStatesBtn = document.getElementById('state-clear-btn');

  multiBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isHidden = multiPanel?.classList.toggle('hidden');
    multiBtn.setAttribute('aria-expanded', String(!isHidden));
    if (!isHidden) {
      renderStateMultiSelectChecklist();
      searchStatesInput?.focus();
    }
  });

  multiPanel?.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  searchStatesInput?.addEventListener('input', (e) => {
    appState.dashboardStateSearch = e.target.value;
    renderStateMultiSelectChecklist();
  });

  selectVisibleBtn?.addEventListener('click', () => {
    const query = normalizeSearchText(appState.dashboardStateSearch);
    const matchingStates = ALL_32_STATE_NAMES.filter((name) =>
      normalizeSearchText(name).includes(query)
    );
    const set = new Set([...appState.dashboardSelectedStates, ...matchingStates]);
    appState.dashboardSelectedStates = ALL_32_STATE_NAMES.filter((n) => set.has(n));
    appState.dashboardStateFilter = 'all';
    syncStateFilterControlsUI();
    renderStateMultiSelectChecklist();
    updateDashboardChartsData();
  });

  clearStatesBtn?.addEventListener('click', () => {
    appState.dashboardSelectedStates = [];
    appState.dashboardStateFilter = 'all';
    appState.dashboardStateSearch = '';
    if (searchStatesInput) searchStatesInput.value = '';
    syncStateFilterControlsUI();
    renderStateMultiSelectChecklist();
    updateDashboardChartsData();
  });
}

// ============================================================================
// 7. VISTA 2: BI & MÉTRICAS DE RECICLAJE
// ============================================================================

function renderBiMetricsView(container) {
  const data = BI_DATA[appState.biPeriod];

  container.innerHTML = `
    <div class="flex flex-col w-full">
      <section class="flex flex-col gap-space-md mb-space-xl">
        <div class="flex items-center gap-space-xs font-label-md text-secondary tracking-wide uppercase">
          <span class="material-symbols-outlined text-secondary text-base">analytics</span>
          <span>INTELIGENCIA AMBIENTAL &amp; TELEMETRÍA CIRCULAR</span>
          <span class="inline-block w-1.5 h-1.5 rounded-full bg-primary mx-space-xs"></span>
          <span class="text-primary font-semibold">GHG Protocol Scope 3</span>
        </div>

        <div class="flex flex-col xl:flex-row xl:items-end justify-between gap-space-md">
          <div class="flex flex-col max-w-3xl">
            <h1 class="font-headline-lg text-on-surface tracking-tight leading-tight">
              BI &amp; Métricas de Reciclaje Automatizado
            </h1>
            <p class="font-body-md text-on-surface-variant mt-space-xs">
              Consolidación en tiempo real de material clasificado mediante inferencia edge de Smart Bin IA, ahorro de emisiones de CO₂ y pureza de fardos en origen.
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-space-md shrink-0">
            <div class="flex items-center p-1 bg-surface-container-high rounded-xl shadow-inner">
              ${[
                { id: '30d', label: '30 Días' },
                { id: 'trim', label: 'Trimestre' },
                { id: 'year', label: 'Año Completo' },
              ]
                .map(
                  (p) => `
                <button
                  type="button"
                  data-bi-period="${p.id}"
                  class="px-space-md py-1.5 rounded-lg font-label-md transition-all cursor-pointer ${
                    appState.biPeriod === p.id
                      ? 'bg-surface-container-lowest text-on-surface shadow-sm font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }"
                >
                  ${p.label}
                </button>
              `
                )
                .join('')}
            </div>

            <button
              id="btn-download-esg"
              type="button"
              class="inline-flex items-center gap-space-xs bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-lg px-space-md py-2.5 rounded-xl shadow-sm hover:shadow transition-all group cursor-pointer"
            >
              <span class="material-symbols-outlined text-xl transition-transform group-hover:translate-y-0.5">download</span>
              <span>Descargar Certificado ESG</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Grid de 4 KPIs -->
      <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-lg mb-space-xl">
        <div class="flex flex-col justify-between p-space-lg bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div class="flex items-start justify-between">
            <span class="font-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
              Masa Total Clasificada
            </span>
            <div class="w-9 h-9 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
              <span class="material-symbols-outlined text-xl">shopping_bag</span>
            </div>
          </div>
          <div class="mt-space-md">
            <div class="flex items-baseline gap-space-xs">
              <span class="font-display-lg text-on-surface leading-none font-bold tabular-nums">${escapeHtml(data.masa)}</span>
              <span class="font-title-md text-on-surface-variant font-medium">Ton</span>
            </div>
            <div class="flex items-center gap-1.5 mt-space-sm text-primary font-label-md">
              <span class="material-symbols-outlined text-lg leading-none">trending_up</span>
              <span class="font-semibold">${escapeHtml(data.masaTrend)}</span>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between p-space-lg bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div class="flex items-start justify-between">
            <span class="font-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
              CO₂ Evitado a la Atmósfera
            </span>
            <div class="px-2 py-0.5 rounded-lg bg-primary text-on-primary font-label-sm font-bold flex items-center tracking-tight">
              CO₂
            </div>
          </div>
          <div class="mt-space-md">
            <div class="flex items-baseline gap-space-xs">
              <span class="font-display-lg text-primary leading-none font-bold tabular-nums">${escapeHtml(data.co2)}</span>
              <span class="font-title-md text-on-surface-variant font-medium">Ton eq</span>
            </div>
            <p class="font-body-sm text-on-surface-variant mt-space-sm">${escapeHtml(data.co2Desc)}</p>
          </div>
        </div>

        <div class="flex flex-col justify-between p-space-lg bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div class="flex items-start justify-between">
            <span class="font-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
              Pureza en Origen
            </span>
            <div class="w-9 h-9 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
              <span class="material-symbols-outlined material-symbols-filled text-xl">verified</span>
            </div>
          </div>
          <div class="mt-space-md">
            <div class="flex items-center gap-space-sm flex-wrap">
              <span class="font-display-lg text-on-surface leading-none font-bold tabular-nums">${escapeHtml(data.pureza)}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold">
                Grado Alimentario
              </span>
            </div>
            <p class="font-body-sm text-on-surface-variant mt-space-sm">${escapeHtml(data.purezaDesc)}</p>
          </div>
        </div>

        <div class="flex flex-col justify-between p-space-lg bg-surface-container-lowest rounded-2xl shadow-sm hover:shadow-md transition-shadow">
          <div class="flex items-start justify-between">
            <span class="font-label-sm text-on-surface-variant tracking-wider uppercase font-semibold">
              Valor Económico Recuperado
            </span>
            <div class="w-9 h-9 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
              <span class="material-symbols-outlined text-xl">payments</span>
            </div>
          </div>
          <div class="mt-space-md">
            <div class="flex items-baseline gap-space-xs">
              <span class="font-display-lg text-on-surface leading-none font-bold tabular-nums">${escapeHtml(data.valor)}</span>
              <span class="font-title-md text-on-surface-variant font-medium">MXN</span>
            </div>
            <p class="font-body-sm text-on-surface-variant mt-space-sm">
              Ingresos generados por venta de subproductos a plantas
            </p>
          </div>
        </div>
      </section>

      <!-- Fila Inferior -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
        <div class="lg:col-span-7 flex flex-col justify-between bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm">
          <div>
            <div class="flex items-center justify-between pb-space-md">
              <h2 class="font-headline-sm text-on-surface font-semibold">
                Desglose por Fracción de Residuo
              </h2>
              <button type="button" id="btn-nir-audit" class="font-label-sm font-medium text-secondary hover:text-primary transition-colors cursor-pointer underline-offset-2 hover:underline">
                Auditoría con Cámara NIR
              </button>
            </div>

            <div class="flex flex-col gap-space-md mt-space-sm">
              ${data.fractions
                .map(
                  (f) => `
                <div class="flex flex-col gap-1.5">
                  <div class="flex items-center justify-between font-label-md">
                    <div class="flex items-center gap-space-xs">
                      <span class="w-2.5 h-2.5 rounded-full ${f.dot}"></span>
                      <span class="text-on-surface font-medium">${escapeHtml(f.name)}</span>
                    </div>
                    <span class="text-on-surface font-semibold tabular-nums">${escapeHtml(f.ton)} (${f.pct}%)</span>
                  </div>
                  <div class="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                    <div class="h-full ${f.bar} rounded-full transition-all duration-700" style="width: ${f.pct}%"></div>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="flex items-center justify-between pt-space-lg mt-space-lg bg-surface-container-low px-space-md py-space-sm rounded-xl">
            <span class="font-body-sm text-on-surface-variant">
              Algoritmo de clasificación auditado por Bureau Veritas
            </span>
            <span class="font-label-md text-primary font-bold">
              Precisión promedio: ${escapeHtml(data.precision)}
            </span>
          </div>
        </div>

        <div class="lg:col-span-5 flex flex-col justify-between bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm">
          <div>
            <div class="flex items-center justify-between pb-space-md">
              <h2 class="font-headline-sm text-on-surface font-semibold">
                Impacto en la Biosfera
              </h2>
              <span class="material-symbols-outlined material-symbols-filled text-primary text-2xl">eco</span>
            </div>

            <div class="flex flex-col gap-space-sm mt-space-xs">
              <div class="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors">
                <div class="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined material-symbols-filled text-2xl">forest</span>
                </div>
                <div class="flex flex-col">
                  <span class="font-headline-sm text-on-surface font-bold leading-tight">${escapeHtml(data.trees)}</span>
                  <span class="font-body-sm text-on-surface-variant">Preservados por reciclaje de celulosa y cartón</span>
                </div>
              </div>

              <div class="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors">
                <div class="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined material-symbols-filled text-2xl">water_drop</span>
                </div>
                <div class="flex flex-col">
                  <span class="font-headline-sm text-on-surface font-bold leading-tight">${escapeHtml(data.water)}</span>
                  <span class="font-body-sm text-on-surface-variant">De agua potable ahorrada en procesos industriales</span>
                </div>
              </div>

              <div class="flex items-center gap-space-md p-space-md bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors">
                <div class="w-12 h-12 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined material-symbols-filled text-2xl">bolt</span>
                </div>
                <div class="flex flex-col">
                  <span class="font-headline-sm text-on-surface font-bold leading-tight">${escapeHtml(data.energy)}</span>
                  <span class="font-body-sm text-on-surface-variant">Energía eléctrica limpia ahorrada en refinería secundaria</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between pt-space-md mt-space-md px-1">
            <div class="flex items-center gap-space-xs">
              <span class="font-label-md font-bold text-on-surface">Índice Circularidad:</span>
              <span class="font-label-md font-bold text-primary">${escapeHtml(data.circularity)}</span>
            </div>
            <span class="font-body-sm text-outline">Actualizado hace 12 min</span>
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('button[data-bi-period]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.biPeriod = btn.getAttribute('data-bi-period');
      renderBiMetricsView(container);
    });
  });

  const nirBtn = document.getElementById('btn-nir-audit');
  if (nirBtn) {
    nirBtn.addEventListener('click', () => {
      openModal(
        'Auditoría Espectrométrica NIR — Bureau Veritas',
        `
          <div class="flex flex-col gap-3">
            <p>Periodo auditado: <strong class="text-on-surface">${escapeHtml(data.label)}</strong></p>
            <div class="p-3 rounded-lg bg-surface-container-low flex flex-col gap-2 text-body-sm">
              <div class="flex justify-between"><span>Longitud de onda infrarroja:</span><strong class="text-on-surface">900 – 1,700 nm</strong></div>
              <div class="flex justify-between"><span>Muestras inspeccionadas:</span><strong class="text-on-surface">1,482,910 ciclos</strong></div>
              <div class="flex justify-between"><span>Precisión promedio certificada:</span><strong class="text-primary">${escapeHtml(data.precision)}</strong></div>
              <div class="flex justify-between"><span>Pureza en origen (PET):</span><strong class="text-secondary">${escapeHtml(data.pureza)}</strong></div>
            </div>
          </div>
        `,
        `<button type="button" id="close-nir-modal" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Entendido</button>`
      );
      document.getElementById('close-nir-modal').addEventListener('click', closeModal);
    });
  }

  const esgBtn = document.getElementById('btn-download-esg');
  if (esgBtn) {
    esgBtn.addEventListener('click', () => {
      const content = [
        'CERTIFICADO OFICIAL ESG - ECOSPHERE SMART BIN IA',
        'Estándar: GHG Protocol Scope 3 | Auditoría: Bureau Veritas',
        `Periodo: ${data.label}`,
        `Masa Total Clasificada: ${data.masa} Ton`,
        `CO2 Evitado a la Atmósfera: ${data.co2} Ton eq`,
        `Pureza en Origen: ${data.pureza}`,
        `Valor Económico Recuperado: ${data.valor} MXN`,
        `Índice de Circularidad: ${data.circularity}`,
        `Fecha de emisión: ${new Date().toISOString()}`,
      ].join('\n');

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Certificado_ESG_Ecosphere_${appState.biPeriod}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      showToast(
        'Certificado ESG Descargado',
        `Reporte ${data.label} emitido bajo GHG Protocol Scope 3.`,
        'primary'
      );
    });
  }
}

// ============================================================================
// 8. VISTA 3: CATÁLOGO & SMART BIN IA
// ============================================================================

function renderCatalogView(container) {
  const activeModel = CATALOG_MODELS[appState.catalogConfig.modelKey] || CATALOG_MODELS.enterprise;
  const units = appState.catalogConfig.units;
  const rawSubtotal = activeModel.price * units;
  const hasFleetDiscount = units >= 5;
  const estimatedTotal = Math.round(hasFleetDiscount ? rawSubtotal * 0.88 : rawSubtotal);

  container.innerHTML = `
    <div class="flex flex-col w-full">
      <!-- Top Navigation Sub-bar & Commercial Status -->
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
        <div>
          <div class="flex items-center gap-space-xs text-secondary mb-space-xs">
            <span class="font-label-sm uppercase tracking-wider">Línea de Hardware Industrial</span>
            <span class="text-outline-variant">•</span>
            <span class="font-label-sm text-primary font-semibold">Generación IV - Edge Neural</span>
          </div>
          <h1 class="font-headline-lg text-on-surface tracking-tight">
            Smart Bin IA: Separación Inteligente por Inferencia Visual
          </h1>
        </div>

        <div class="flex items-center gap-space-md bg-surface-container-lowest p-space-sm px-space-md rounded-xl shadow-sm self-start lg:self-auto">
          <div class="flex items-center gap-space-xs">
            <span class="relative flex h-3 w-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span class="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span class="font-label-md text-on-surface">Red Neural V4.8 Activa</span>
          </div>
          <div class="h-4 w-px bg-surface-variant"></div>
          <div class="font-label-sm text-on-surface-variant">
            Latencia de inferencia: <span class="font-semibold text-primary">42 ms</span>
          </div>
        </div>
      </div>

      <!-- Hero Section -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl items-stretch">
        <div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div class="flex items-center justify-between mb-space-md z-10">
            <span class="px-space-sm py-1 rounded bg-primary text-on-primary font-label-sm tracking-wide">
              TECNOLOGÍA PATENTADA
            </span>
            <span class="font-label-sm text-secondary flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">verified</span> Certificación CE &amp; ISO 14001
            </span>
          </div>

          <div class="relative w-full aspect-video rounded-lg overflow-hidden bg-surface-container-low mb-space-md group flex items-center justify-center">
            <img
              alt="Smart Bin IA Generación IV en oficina corporativa"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerpolicy="no-referrer"
              src="${IMAGES.heroSmartBin}"
            />
            <button
              type="button"
              data-diagram-step="1"
              class="absolute top-6 left-1/4 -translate-x-1/2 p-2 rounded-full ${
                appState.diagramStep === 1
                  ? 'bg-primary text-on-primary ring-2 ring-on-primary'
                  : 'bg-surface-container-lowest/90 text-on-surface'
              } backdrop-blur-md shadow-md hover:scale-110 transition-transform flex items-center gap-1 cursor-pointer"
            >
              <span class="material-symbols-outlined text-xl">videocam</span>
              <span class="font-label-sm pr-1">1. Módulo HD</span>
            </button>
            <button
              type="button"
              data-diagram-step="2"
              class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 rounded-full ${
                appState.diagramStep === 2
                  ? 'bg-secondary text-on-secondary ring-2 ring-on-secondary'
                  : 'bg-surface-container-lowest/90 text-on-surface'
              } backdrop-blur-md shadow-md hover:scale-110 transition-transform flex items-center gap-1 cursor-pointer"
            >
              <span class="material-symbols-outlined text-xl">memory</span>
              <span class="font-label-sm pr-1">2. Edge IA Core</span>
            </button>
            <button
              type="button"
              data-diagram-step="3"
              class="absolute bottom-6 right-1/4 translate-x-1/2 p-2 rounded-full ${
                appState.diagramStep === 3
                  ? 'bg-primary-container text-on-primary-container ring-2 ring-primary'
                  : 'bg-surface-container-lowest/90 text-on-surface'
              } backdrop-blur-md shadow-md hover:scale-110 transition-transform flex items-center gap-1 cursor-pointer"
            >
              <span class="material-symbols-outlined text-xl">sensors</span>
              <span class="font-label-sm pr-1">3. Apertura Touchless</span>
            </button>
          </div>

          <div class="grid grid-cols-3 gap-space-md bg-surface-container-low p-space-md rounded-lg">
            <div>
              <div class="font-headline-sm text-primary leading-tight">99.2%</div>
              <div class="font-label-sm text-on-surface-variant">Precisión Clasificación</div>
            </div>
            <div>
              <div class="font-headline-sm text-secondary leading-tight">0.3 seg</div>
              <div class="font-label-sm text-on-surface-variant">Tiempo de Respuesta</div>
            </div>
            <div>
              <div class="font-headline-sm text-on-surface leading-tight">100%</div>
              <div class="font-label-sm text-on-surface-variant">Autónomo Offline</div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-space-xs text-secondary mb-space-xs">
              <span class="material-symbols-outlined text-lg">schema</span>
              <span class="font-label-md uppercase tracking-wider">Flujo de Trabajo Operativo</span>
            </div>
            <h2 class="font-headline-md text-on-surface mb-space-md">Ingeniería sin fricción para el usuario</h2>

            <div class="flex flex-col gap-space-md">
              ${[
                {
                  step: 1,
                  icon: 'lens',
                  iconBox: 'bg-primary-container text-on-primary-container',
                  title: 'a) Visión HD con Sensor IR',
                  badge: 'ToF 3D',
                  badgeClass: 'bg-primary-container text-on-primary-container',
                  desc: 'Cámara ultra gran angular de 1080p con matriz infrarroja activa. Detecta la proximidad del usuario a 40 cm y mapea la densidad y volumen del residuo de inmediato sin importar iluminación ambiente.',
                },
                {
                  step: 2,
                  icon: 'psychology',
                  iconBox: 'bg-secondary text-on-secondary',
                  title: 'b) Procesador Edge AI Local',
                  badge: 'NPU 2.4 TOPS',
                  badgeClass: 'bg-secondary-container text-on-secondary-container',
                  desc: 'Inferencia neural en el dispositivo. Discrimina al instante PET reciclable, vidrio, restos orgánicos, latas de aluminio y derivados de celulosa sin enviar datos a la nube externa.',
                },
                {
                  step: 3,
                  icon: 'accessible',
                  iconBox: 'bg-tertiary-container text-on-tertiary-container',
                  title: 'c) Apertura Mecánica Touchless',
                  badge: 'WCAG AAA',
                  badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
                  desc: 'Compuerta motorizada silenciosa orientada al compartimento verificado. Cero contacto manual para máxima asepsia hospitalaria y corporativa, con altura ergonómica universal.',
                },
              ]
                .map(
                  (item) => `
                <button
                  type="button"
                  data-diagram-step="${item.step}"
                  class="text-left p-space-md rounded-lg transition-all cursor-pointer ${
                    appState.diagramStep === item.step
                      ? 'bg-surface-container shadow-sm ring-2 ring-primary'
                      : 'bg-surface-container-low hover:bg-surface-container-high'
                  }"
                >
                  <div class="flex items-start gap-space-md">
                    <div class="h-10 w-10 shrink-0 rounded-lg ${item.iconBox} flex items-center justify-center">
                      <span class="material-symbols-outlined">${item.icon}</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="flex items-center justify-between mb-space-xs gap-2">
                        <span class="font-title-md text-on-surface">${item.title}</span>
                        <span class="text-xs px-2 py-0.5 rounded ${item.badgeClass} font-medium shrink-0">${item.badge}</span>
                      </div>
                      <p class="font-body-sm text-on-surface-variant leading-relaxed">${item.desc}</p>
                    </div>
                  </div>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="mt-space-md p-space-sm bg-surface-container-high rounded-lg flex items-center justify-between">
            <span class="font-label-sm text-on-surface-variant">Conectividad Mesh &amp; LoRaWAN</span>
            <span class="font-label-sm text-primary font-semibold flex items-center gap-1">
              <span class="material-symbols-outlined text-sm">wifi</span> Telemetría Encriptada
            </span>
          </div>
        </div>
      </section>

      <!-- Ethical Guarantee Banner -->
      <div class="w-full bg-surface-container-lowest rounded-xl p-space-md mb-space-xl shadow-sm flex flex-col md:flex-row items-center gap-space-md">
        <div class="h-12 w-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-2xl">verified_user</span>
        </div>
        <div class="flex-1">
          <h3 class="font-title-md text-on-surface flex flex-wrap items-center gap-space-xs">
            <span>Transparencia Ética al Consumidor y Propiedad Total</span>
            <span class="text-xs px-2 py-0.5 bg-primary-fixed text-on-primary-fixed rounded font-semibold uppercase">Sin Bloqueos</span>
          </h3>
          <p class="font-body-md text-on-surface-variant mt-1">
            El <strong class="text-on-surface">Smart Bin IA funciona de manera 100% autónoma y completa desde el primer día</strong>. El Servicio de Mantenimiento Preventivo y Sustitución de Piezas es complementario y estrictamente opcional, diseñado para extender la vida útil según el volumen operativo de su instalación sin forzar suscripciones obligatorias.
          </p>
        </div>
        <div class="shrink-0">
          <a class="px-space-md py-space-sm rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-variant transition-colors font-label-lg inline-flex items-center gap-1" href="#catalogo-modelos">
            <span>Garantía de Fábrica</span>
            <span class="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </div>

      <!-- Models Catalog -->
      <section class="mb-space-xl" id="catalogo-modelos">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
          <div>
            <span class="font-label-md text-secondary uppercase tracking-wider">Portafolio Modular 2025</span>
            <h2 class="font-headline-lg text-on-surface">Catálogo de Modelos Smart Bin IA</h2>
          </div>
          <div class="font-body-sm text-on-surface-variant max-w-md">
            Diseñados con chasis de acero al carbono reciclado y bandejas de polímero bacteriostático de fácil extracción.
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          ${Object.values(CATALOG_MODELS)
            .map((m) => {
              const isSelected = activeModel.key === m.key;
              return `
              <div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow ${
                isSelected ? 'ring-2 ring-primary' : ''
              }">
                ${
                  m.featured
                    ? `<div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-space-md py-0.5 rounded-full font-label-sm shadow-sm tracking-wide whitespace-nowrap">
                        ESTÁNDAR CORPORATIVO MÁS ELEGIDO
                      </div>`
                    : ''
                }
                <div>
                  <div class="flex items-center justify-between mb-space-sm">
                    <span class="px-space-xs py-0.5 rounded ${
                      m.key === 'enterprise'
                        ? 'bg-primary-fixed text-on-primary-fixed font-semibold'
                        : m.key === 'industrial'
                        ? 'bg-tertiary-fixed text-on-tertiary-fixed font-semibold'
                        : 'bg-surface-container text-on-surface-variant'
                    } font-label-sm uppercase">${escapeHtml(m.badgeLeft)}</span>
                    <span class="font-label-sm ${m.key === 'enterprise' ? 'text-primary' : 'text-secondary'} font-semibold">${escapeHtml(
                m.badgeRight
              )}</span>
                  </div>
                  <div class="aspect-4/3 rounded-lg overflow-hidden bg-surface-container-low mb-space-md">
                    <img alt="${escapeHtml(m.name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer" src="${
                m.image
              }" />
                  </div>
                  <h3 class="font-headline-sm text-on-surface">${escapeHtml(m.name)}</h3>
                  <p class="font-body-sm text-on-surface-variant mt-1 mb-space-md">${escapeHtml(m.description)}</p>
                  <div class="flex flex-col gap-space-xs py-space-sm mb-space-md bg-surface-container-low rounded-lg px-space-md">
                    ${m.specs
                      .map(
                        (sp) => `
                      <div class="flex justify-between items-center text-body-sm gap-2">
                        <span class="text-on-surface-variant">${escapeHtml(sp.label)}</span>
                        <span class="font-semibold ${sp.accent} text-right">${escapeHtml(sp.value)}</span>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
                <div class="pt-space-sm">
                  <div class="flex items-baseline justify-between mb-space-md">
                    <div>
                      <span class="font-headline-md ${m.key === 'enterprise' ? 'text-primary' : 'text-on-surface'} tabular-nums">${formatMXN(
                m.price,
                0
              )}</span>
                      <span class="font-label-sm text-on-surface-variant"> + IVA</span>
                    </div>
                    <span class="font-label-sm ${m.key === 'industrial' ? 'text-secondary' : 'text-primary'} font-semibold">${escapeHtml(
                m.availability
              )}</span>
                  </div>
                  <button
                    type="button"
                    data-select-model="${m.key}"
                    class="w-full h-11 rounded-lg ${
                      isSelected || m.featured
                        ? 'bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container'
                        : 'bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface'
                    } font-label-lg transition-colors flex items-center justify-center gap-space-xs shadow-sm cursor-pointer"
                  >
                    <span>${isSelected ? 'Modelo Seleccionado' : m.featured ? 'Seleccionar Modelo Recomendado' : 'Seleccionar Modelo'}</span>
                    <span class="material-symbols-outlined text-base">${isSelected ? 'check_circle' : m.featured ? 'arrow_forward' : 'check'}</span>
                  </button>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>

      <!-- Interactive Configurator -->
      <section class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-xl" id="configurador-hardware">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-md mb-space-lg">
          <div>
            <div class="flex items-center gap-space-xs text-secondary mb-space-xs">
              <span class="material-symbols-outlined text-lg">tune</span>
              <span class="font-label-md uppercase tracking-wider">Configurador Express B2B &amp; B2C</span>
            </div>
            <h2 class="font-headline-md text-on-surface">Personaliza tu Despliegue de Hardware</h2>
          </div>
          <div class="flex items-center gap-space-sm bg-surface-container px-space-md py-space-xs rounded-lg">
            <span class="font-label-sm text-on-surface-variant">Selección activa:</span>
            <span class="font-title-md text-primary">${escapeHtml(activeModel.name)}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          <div class="lg:col-span-8 flex flex-col gap-space-md">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div class="bg-surface-container-low p-space-md rounded-lg">
                <label class="font-label-lg text-on-surface block mb-space-xs" for="catalog-units-input">Cantidad de Unidades</label>
                <p class="font-body-sm text-on-surface-variant mb-space-sm">Descuento de flota automático a partir de 5 unidades (-12%).</p>
                <div class="flex items-center gap-space-sm">
                  <button type="button" id="catalog-units-dec" class="h-10 w-10 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high flex items-center justify-center font-bold text-lg shadow-sm cursor-pointer">-</button>
                  <input id="catalog-units-input" type="number" min="1" max="100" value="${units}" readonly class="h-10 w-24 text-center rounded-lg bg-surface-container-lowest text-on-surface font-title-md shadow-sm tabular-nums" />
                  <button type="button" id="catalog-units-inc" class="h-10 w-10 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high flex items-center justify-center font-bold text-lg shadow-sm cursor-pointer">+</button>
                  ${
                    hasFleetDiscount
                      ? '<span class="px-2 py-1 rounded bg-primary-fixed text-on-primary-fixed font-label-sm font-semibold">-12% Flota</span>'
                      : ''
                  }
                </div>
              </div>

              <div class="bg-surface-container-low p-space-md rounded-lg">
                <span class="font-label-lg text-on-surface block mb-space-xs">Acabado y Color Estructural</span>
                <p class="font-body-sm text-on-surface-variant mb-space-sm">Pintura electrostática con protección UV y huellas dactilares.</p>
                <div class="flex items-center gap-space-sm">
                  ${[
                    { label: 'Verde Industrial / Antracita', short: 'Verde / Grafito', dot: 'bg-primary' },
                    { label: 'Blanco Quirúrgico Puro', short: 'Blanco Sala', dot: 'bg-surface-container-highest' },
                  ]
                    .map(
                      (fin) => `
                    <button
                      type="button"
                      data-catalog-finish="${fin.label}"
                      class="flex-1 py-2 px-space-xs rounded-lg bg-surface-container-lowest text-on-surface font-label-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer ${
                        appState.catalogConfig.finish === fin.label ? 'ring-2 ring-primary' : 'hover:ring-2 hover:ring-secondary'
                      }"
                    >
                      <span class="w-3 h-3 rounded-full ${fin.dot} inline-block border border-outline-variant"></span>
                      <span>${fin.short}</span>
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <div class="bg-surface-container-low p-space-md rounded-lg">
              <span class="font-label-lg text-on-surface flex flex-wrap items-center gap-2 mb-space-xs">
                <span>Servicio Opcional de Mantenimiento Preventivo &amp; Telemetría Premium</span>
                <span class="text-xs px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant uppercase font-semibold">100% Opcional</span>
              </span>
              <p class="font-body-sm text-on-surface-variant">
                Garantiza sustitución in situ de sensores, calibración de lentes HD cada 6 meses y recambio inmediato de servomotores.
              </p>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md mt-space-md">
                <label class="relative flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-lowest cursor-pointer shadow-sm hover:bg-surface-bright ${
                  appState.catalogConfig.maintenancePerUnit === 0 ? 'ring-2 ring-primary' : ''
                }">
                  <input type="radio" name="catalog-maint" value="0" ${
                    appState.catalogConfig.maintenancePerUnit === 0 ? 'checked' : ''
                  } class="mt-1 h-4 w-4 accent-primary" />
                  <div class="flex-1">
                    <span class="font-title-md text-on-surface block">Sin Mantenimiento Suscrito</span>
                    <span class="font-body-sm text-on-surface-variant block mt-1">El equipo opera completamente autónomo. Soporte técnico por demanda según tarifa horaria estándar.</span>
                    <span class="font-label-sm text-primary font-semibold block mt-2">$0 MXN / mes</span>
                  </div>
                </label>

                <label class="relative flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-lowest cursor-pointer shadow-sm hover:bg-surface-bright ${
                  appState.catalogConfig.maintenancePerUnit === 980 ? 'ring-2 ring-secondary' : ''
                }">
                  <input type="radio" name="catalog-maint" value="980" ${
                    appState.catalogConfig.maintenancePerUnit === 980 ? 'checked' : ''
                  } class="mt-1 h-4 w-4 accent-primary" />
                  <div class="flex-1">
                    <span class="font-title-md text-on-surface block">Plan Smart Total Care</span>
                    <span class="font-body-sm text-on-surface-variant block mt-1">SLA de sustitución física en 4 horas, actualizaciones OTA de modelos IA y monitoreo predictivo.</span>
                    <span class="font-label-sm text-secondary font-semibold block mt-2">+ $980 MXN / mes por unidad</span>
                  </div>
                </label>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div>
                <label class="font-label-sm text-on-surface block mb-1" for="catalog-delivery-address">Dirección de Entrega / Despliegue</label>
                <input id="catalog-delivery-address" type="text" value="${escapeHtml(
                  appState.catalogConfig.deliveryAddress
                )}" placeholder="Ej. Av. Paseo de la Reforma 222, CDMX" class="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline font-body-md focus:outline-none focus:ring-2 focus:ring-secondary" />
              </div>
              <div>
                <label class="font-label-sm text-on-surface block mb-1" for="catalog-connectivity">Módulo de Conectividad Primario</label>
                <select id="catalog-connectivity" class="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer">
                  ${[
                    'WiFi 6E Corporativo + Ethernet PoE',
                    'Módem Celular Industrial 4G/LTE / 5G e-SIM',
                    'LoRaWAN Privado para Campus & Naves',
                  ]
                    .map(
                      (c) =>
                        `<option value="${escapeHtml(c)}" ${
                          appState.catalogConfig.connectivity === c ? 'selected' : ''
                        }>${escapeHtml(c)}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 bg-surface-container rounded-xl p-space-md flex flex-col justify-between">
            <div>
              <h3 class="font-title-md text-on-surface mb-space-md flex items-center justify-between">
                <span>Resumen Presupuestario</span>
                <span class="material-symbols-outlined text-secondary">receipt_long</span>
              </h3>
              <div class="flex flex-col gap-space-sm mb-space-md font-body-sm">
                <div class="flex justify-between text-on-surface-variant gap-2">
                  <span>${escapeHtml(activeModel.name)}</span>
                  <span class="text-on-surface font-semibold tabular-nums">${formatMXN(activeModel.price)}</span>
                </div>
                <div class="flex justify-between text-on-surface-variant">
                  <span>Unidades:</span>
                  <span class="text-on-surface font-semibold tabular-nums">${units}</span>
                </div>
                <div class="flex justify-between text-on-surface-variant gap-2">
                  <span>Plan de Servicio:</span>
                  <span class="text-on-surface font-semibold text-right">${escapeHtml(appState.catalogConfig.maintenanceName)}</span>
                </div>
                <div class="flex justify-between text-on-surface-variant">
                  <span>Logística &amp; Calibración Inicial:</span>
                  <span class="text-primary font-semibold">Bonificado (Gratis)</span>
                </div>
                <div class="h-px bg-surface-variant my-space-xs"></div>
                <div class="flex justify-between items-baseline pt-space-xs">
                  <span class="font-headline-sm text-on-surface">Total Estimado</span>
                  <div class="text-right">
                    <span class="font-headline-lg text-primary tabular-nums">${formatMXN(estimatedTotal, 0)}</span>
                    <span class="block font-label-sm text-on-surface-variant">+ IVA aplicable</span>
                  </div>
                </div>
              </div>

              <div class="p-space-sm bg-surface-container-lowest rounded-lg mb-space-md flex flex-col gap-space-xs">
                <div class="flex items-center gap-space-xs text-on-surface font-label-sm">
                  <span class="material-symbols-outlined text-primary text-base">check_circle</span>
                  <span>Hardware de propiedad directa (Sin bloqueo de software)</span>
                </div>
                <div class="flex items-center gap-space-xs text-on-surface font-label-sm">
                  <span class="material-symbols-outlined text-secondary text-base">bolt</span>
                  <span>Integración API REST con ERP/SAP incluida</span>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                id="btn-catalog-checkout"
                class="w-full h-12 rounded-lg bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-space-sm group cursor-pointer"
              >
                <span>Configurar Pedido &amp; Envío</span>
                <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">shopping_cart_checkout</span>
              </button>
              <p class="font-label-sm text-center text-on-surface-variant mt-space-xs">
                Paso 1 de 2: Se abrirá la consola de gestión de pedidos y facturación CRM.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Edge AI Table -->
      <section class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
        <div class="flex items-center justify-between mb-space-md">
          <div>
            <span class="font-label-md text-secondary uppercase tracking-wider">Matriz de Rendimiento Neuronal</span>
            <h3 class="font-headline-md text-on-surface">Capacidades de Clasificación Edge AI</h3>
          </div>
          <div class="hidden sm:flex items-center gap-space-xs font-label-sm text-on-surface-variant">
            <span class="h-2 w-2 rounded-full bg-primary"></span>
            <span>Reentrenamiento Dinámico Local</span>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr class="bg-surface-container-low text-on-surface-variant font-label-sm uppercase">
                <th class="py-3 px-4 rounded-l-lg">Material / Residuo</th>
                <th class="py-3 px-4">Sensor Óptico Primario</th>
                <th class="py-3 px-4">Precisión Algorítmica</th>
                <th class="py-3 px-4">Mecanismo de Desvío</th>
                <th class="py-3 px-4 rounded-r-lg">Estatus Operativo</th>
              </tr>
            </thead>
            <tbody class="font-body-sm text-on-surface">
              ${EDGE_AI_ROWS.map(
                (r) => `
                <tr class="hover:bg-surface-container-low transition-colors">
                  <td class="py-3 px-4 font-semibold flex items-center gap-2">
                    <span class="material-symbols-outlined ${r.iconColor} text-lg">${r.icon}</span>
                    <span>${escapeHtml(r.material)}</span>
                  </td>
                  <td class="py-3 px-4 text-on-surface-variant">${escapeHtml(r.sensor)}</td>
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-2">
                      <div class="w-20 bg-surface-container-high h-2 rounded-full overflow-hidden">
                        <div class="${r.barColor} h-full" style="width: ${Math.round(r.precision)}%"></div>
                      </div>
                      <span class="font-semibold ${r.textColor} tabular-nums">${r.precision}%</span>
                    </div>
                  </td>
                  <td class="py-3 px-4">${escapeHtml(r.diversion)}</td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-0.5 rounded-full ${r.badgeClass} font-label-sm">Activo</span>
                  </td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('button[data-diagram-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.diagramStep = Number(btn.getAttribute('data-diagram-step'));
      renderCatalogView(container);
    });
  });

  container.querySelectorAll('button[data-select-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.catalogConfig.modelKey = btn.getAttribute('data-select-model');
      renderCatalogView(container);
      const cfg = document.getElementById('configurador-hardware');
      if (cfg) cfg.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const decBtn = document.getElementById('catalog-units-dec');
  const incBtn = document.getElementById('catalog-units-inc');
  if (decBtn) {
    decBtn.addEventListener('click', () => {
      appState.catalogConfig.units = Math.max(1, appState.catalogConfig.units - 1);
      renderCatalogView(container);
    });
  }
  if (incBtn) {
    incBtn.addEventListener('click', () => {
      appState.catalogConfig.units = Math.min(100, appState.catalogConfig.units + 1);
      renderCatalogView(container);
    });
  }

  container.querySelectorAll('button[data-catalog-finish]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.catalogConfig.finish = btn.getAttribute('data-catalog-finish');
      renderCatalogView(container);
    });
  });

  container.querySelectorAll('input[name="catalog-maint"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const fee = Number(e.target.value);
      appState.catalogConfig.maintenancePerUnit = fee;
      appState.catalogConfig.maintenanceName =
        fee === 0 ? 'Solo Hardware ($0 MXN)' : 'Plan Total Care (SLA 4h)';
      renderCatalogView(container);
    });
  });

  const addrInput = document.getElementById('catalog-delivery-address');
  if (addrInput) {
    addrInput.addEventListener('input', (e) => {
      appState.catalogConfig.deliveryAddress = e.target.value;
    });
  }

  const connSelect = document.getElementById('catalog-connectivity');
  if (connSelect) {
    connSelect.addEventListener('change', (e) => {
      appState.catalogConfig.connectivity = e.target.value;
    });
  }

  const checkoutBtn = document.getElementById('btn-catalog-checkout');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      appState.checkout.modelKey = appState.catalogConfig.modelKey;
      appState.checkout.qty = appState.catalogConfig.units;
      appState.checkout.serviceIncluded = appState.catalogConfig.maintenancePerUnit > 0;
      if (appState.catalogConfig.deliveryAddress.trim()) {
        appState.checkout.address = appState.catalogConfig.deliveryAddress.trim();
      }
      appState.checkout.step = 3;
      navigateTo('gestion-de-pedidos-checkout');
    });
  }
}

// ============================================================================
// 9. VISTA 4: GESTIÓN DE PEDIDOS & CHECKOUT
// ============================================================================

function computeCheckoutSummary() {
  const c = appState.checkout;
  const model = CATALOG_MODELS[c.modelKey] || CATALOG_MODELS.enterprise;
  const qty = Math.max(1, Math.min(50, Number(c.qty) || 1));
  const hardwareRaw = qty * model.price;
  const hasFleetDiscount = qty >= 5;
  const hardwareTotal = hasFleetDiscount ? Math.round(hardwareRaw * 0.88) : hardwareRaw;
  const serviceMonthly = c.serviceIncluded ? qty * 760 : 0;
  const subtotal = hardwareTotal + c.shippingCost;
  const tax = subtotal * 0.16;
  const grandTotal = subtotal + tax;
  return { model, qty, hardwareTotal, hasFleetDiscount, serviceMonthly, subtotal, tax, grandTotal };
}

function renderCheckoutView(container) {
  const c = appState.checkout;
  const sum = computeCheckoutSummary();
  const isEmailValid = c.email.includes('@') && c.email.includes('.');
  const finishLabels = {
    carbon: 'Verde Bosque Orgánico',
    steel: 'Azul Océano PET',
    matte: 'Gris Industrial Anodizado',
  };

  container.innerHTML = `
    <div class="flex flex-col w-full pb-space-xl">
      <!-- Top Banner -->
      <div class="w-full flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-lg bg-surface-container-low p-space-md rounded-xl shadow-sm">
        <div class="flex items-center gap-space-sm">
          <div class="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
            <span aria-hidden="true" class="material-symbols-outlined text-2xl">shopping_cart_checkout</span>
          </div>
          <div>
            <div class="flex items-center gap-space-xs">
              <span class="font-label-sm uppercase tracking-wider text-secondary">Flujo de Checkout B2B/B2C</span>
              <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span class="font-label-sm text-on-surface-variant font-medium">Validación Criptográfica &amp; Alta CRM</span>
            </div>
            <h1 class="font-headline-md text-on-surface tracking-tight">Gestión de Pedidos &amp; Despacho Inteligente</h1>
          </div>
        </div>
        <div class="flex items-center gap-space-xs self-start md:self-auto bg-surface-container-lowest px-space-md py-1.5 rounded-lg shadow-sm">
          <span aria-hidden="true" class="material-symbols-outlined material-symbols-filled text-primary text-base">verified_user</span>
          <span class="font-label-md text-on-surface">IHC Ético · 0% Patrones Oscuros · WCAG AAA</span>
        </div>
      </div>

      <!-- Stepper -->
      <div aria-label="Progreso del pedido" class="w-full mb-space-xl bg-surface-container-lowest p-space-md rounded-xl shadow-sm" role="region">
        <div class="flex items-center justify-between relative">
          <div aria-hidden="true" class="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-surface-container-high z-0">
            <div class="h-full bg-primary transition-all duration-300" style="width: ${c.step === 1 ? '33%' : c.step === 2 ? '66%' : '100%'}"></div>
          </div>
          ${[
            { num: 1, title: 'Datos del Comprador' },
            { num: 2, title: 'Dirección & Logística' },
            { num: 3, title: 'Equipos & Servicios' },
          ]
            .map((st) => {
              const active = c.step === st.num;
              const completed = c.step > st.num;
              return `
              <button
                type="button"
                data-checkout-step="${st.num}"
                ${active ? 'aria-current="step"' : ''}
                class="relative z-10 flex items-center gap-space-sm text-left group focus:outline-none cursor-pointer"
              >
                <div class="w-10 h-10 rounded-full ${
                  active || completed ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-high text-on-surface-variant'
                } flex items-center justify-center font-label-lg transition-transform group-hover:scale-105 ring-4 ring-surface-container-lowest">
                  ${st.num}
                </div>
                <div class="hidden sm:flex flex-col">
                  <span class="font-label-sm uppercase tracking-wider ${active ? 'text-primary font-bold' : 'text-outline font-medium'}">Paso ${st.num}</span>
                  <span class="font-title-md ${active ? 'text-on-surface' : 'text-on-surface-variant'}">${st.title}</span>
                </div>
              </button>
            `;
            })
            .join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        <!-- LEFT COLUMN -->
        <div class="lg:col-span-8 flex flex-col gap-space-lg">
          ${
            c.step === 1
              ? `
            <section class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div class="flex items-center justify-between mb-space-md">
                <div>
                  <span class="font-label-sm uppercase tracking-widest text-primary font-bold">Identificación del Cliente</span>
                  <h2 class="font-headline-sm text-on-surface">1. Perfil del Titular o Representante B2B</h2>
                </div>
                <span aria-hidden="true" class="material-symbols-outlined text-secondary text-2xl">badge</span>
              </div>
              <p class="font-body-md text-on-surface-variant mb-space-lg">
                Ingrese los datos de contacto corporativo para asociar los sensores de clasificación al panel de telemetría y generar la orden fiscal.
              </p>

              <form id="checkout-step1-form" class="space-y-space-md">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="buyer-fullname">Nombre Completo o Razón Social <span class="text-error">*</span></label>
                    <div class="relative">
                      <span aria-hidden="true" class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">person</span>
                      <input id="buyer-fullname" type="text" required value="${escapeHtml(c.fullname)}" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                    </div>
                    <span class="font-label-sm text-on-surface-variant">Persona autorizada para el alta de infraestructura telemétrica.</span>
                  </div>

                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface flex items-center justify-between" for="buyer-email">
                      <span>Correo Corporativo <span class="text-error">*</span></span>
                      <span id="email-status-badge" class="font-label-sm ${isEmailValid ? 'text-primary font-semibold' : 'text-outline'} flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">${isEmailValid ? 'check_circle' : 'pending'}</span>
                        ${isEmailValid ? 'Válido' : 'Incompleto'}
                      </span>
                    </label>
                    <div class="relative">
                      <span aria-hidden="true" class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                      <input id="buyer-email" type="email" required value="${escapeHtml(c.email)}" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                    </div>
                    <span class="font-label-sm text-on-surface-variant">Recibirá los tokens criptográficos de vinculación con el Smart Bin.</span>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="buyer-phone">Teléfono Directo de Planta / Móvil <span class="text-error">*</span></label>
                    <div class="relative">
                      <span aria-hidden="true" class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">call</span>
                      <input id="buyer-phone" type="tel" required value="${escapeHtml(c.phone)}" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                    </div>
                  </div>

                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface flex items-center gap-1" for="comm-preference">
                      <span>Preferencia de Comunicación Accesible</span>
                      <span class="material-symbols-outlined text-sm text-secondary">accessibility_new</span>
                    </label>
                    <select id="comm-preference" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer">
                      ${[
                        { v: 'email-screenreader', l: 'Texto plano optimizado para lector de pantalla' },
                        { v: 'whatsapp-direct', l: 'Mensajería instantánea directa / WhatsApp Bot' },
                        { v: 'phone-highclarity', l: 'Llamada asistida por técnico certificado' },
                        { v: 'standard-email', l: 'Correo corporativo estándar (PDF accesible)' },
                      ]
                        .map((o) => `<option value="${o.v}" ${c.commPref === o.v ? 'selected' : ''}>${o.l}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>

                <div class="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm">
                  <span aria-hidden="true" class="material-symbols-outlined text-primary text-xl mt-0.5">diversity_1</span>
                  <p class="font-body-sm text-on-surface-variant">
                    Todos los comprobantes fiscales y contratos digitales de esta plataforma se entregan bajo estándar PDF/UA y con transcripción sintética para interoperabilidad total.
                  </p>
                </div>

                <div class="flex justify-end pt-space-sm">
                  <button type="submit" class="px-space-lg py-2.5 bg-primary text-on-primary font-label-lg rounded-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-space-xs cursor-pointer">
                    <span>Continuar a Logística</span>
                    <span class="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </form>
            </section>
          `
              : c.step === 2
              ? `
            <section class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div class="flex items-center justify-between mb-space-md">
                <div>
                  <span class="font-label-sm uppercase tracking-widest text-primary font-bold">Distribución &amp; Entregas Técnicas</span>
                  <h2 class="font-headline-sm text-on-surface">2. Destino de Entrega &amp; Logística Asistida</h2>
                </div>
                <span aria-hidden="true" class="material-symbols-outlined text-secondary text-2xl">local_shipping</span>
              </div>
              <p class="font-body-md text-on-surface-variant mb-space-lg">
                Nuestros Smart Bins IA se entregan mediante transporte técnico paletizado con descarga en planta baja o muelle habilitado.
              </p>

              <form id="checkout-step2-form" class="space-y-space-md">
                <div class="flex flex-col gap-space-xs">
                  <label class="font-label-lg text-on-surface" for="shipping-address">Dirección Detallada (Calle, Número, Módulo, Nave) <span class="text-error">*</span></label>
                  <div class="relative">
                    <span aria-hidden="true" class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-xl">location_on</span>
                    <input id="shipping-address" type="text" required value="${escapeHtml(c.address)}" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="shipping-city">Ciudad <span class="text-error">*</span></label>
                    <input id="shipping-city" type="text" required value="${escapeHtml(c.city)}" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                  </div>
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="shipping-zip">Código Postal <span class="text-error">*</span></label>
                    <input id="shipping-zip" type="text" required value="${escapeHtml(c.zip)}" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
                  </div>
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="shipping-schedule">Franja Horaria Preferida</label>
                    <select id="shipping-schedule" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer">
                      ${[
                        { v: 'morning', l: '08:00 - 12:00 (Recepción Operativa)' },
                        { v: 'afternoon', l: '13:00 - 17:00 (Turno Tarde General)' },
                        { v: 'flexible', l: 'Jornada Completa Indistinta' },
                      ]
                        .map((s) => `<option value="${s.v}" ${c.schedule === s.v ? 'selected' : ''}>${s.l}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>

                <div class="flex flex-col gap-space-xs">
                  <label class="font-label-lg text-on-surface flex items-center justify-between" for="shipping-notes">
                    <span>Indicaciones Especiales de Acceso &amp; Descarga</span>
                    <span class="font-label-sm text-secondary font-medium">Accesibilidad universal</span>
                  </label>
                  <textarea id="shipping-notes" rows="3" class="w-full p-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary">${escapeHtml(
                    c.notes
                  )}</textarea>
                </div>

                <div class="p-space-md bg-surface-container-low rounded-lg flex items-center justify-between gap-4">
                  <div class="flex items-center gap-space-sm">
                    <span aria-hidden="true" class="material-symbols-outlined text-secondary text-2xl">hub</span>
                    <div>
                      <span class="font-label-md text-on-surface block">Centro de Despacho Regional Norte: 32 km de destino</span>
                      <span class="font-body-sm text-on-surface-variant">Tarifa calibrada automáticamente por peso volumétrico y montacargas.</span>
                    </div>
                  </div>
                  <span id="shipping-cost-preview" class="font-title-md text-primary font-bold tabular-nums">${formatMXN(
                    c.shippingCost
                  )}</span>
                </div>

                <div class="flex justify-between pt-space-sm">
                  <button type="button" id="btn-back-step1" class="px-space-md py-2.5 bg-surface-container-high text-on-surface font-label-lg rounded-lg shadow-sm hover:bg-surface-container transition-all flex items-center gap-space-xs cursor-pointer">
                    <span class="material-symbols-outlined text-lg">arrow_back</span>
                    <span>Volver a Datos</span>
                  </button>
                  <button type="submit" class="px-space-lg py-2.5 bg-primary text-on-primary font-label-lg rounded-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-space-xs cursor-pointer">
                    <span>Continuar a Selección de Equipos</span>
                    <span class="material-symbols-outlined text-lg">arrow_forward</span>
                  </button>
                </div>
              </form>
            </section>
          `
              : `
            <section class="flex flex-col gap-space-lg">
              <div class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
                <div class="flex items-center justify-between mb-space-md">
                  <div>
                    <span class="font-label-sm uppercase tracking-widest text-primary font-bold">Hardware Inteligente Certificado</span>
                    <h2 class="font-headline-sm text-on-surface">3. Configuración Smart Bin IA</h2>
                  </div>
                  <span class="px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm">
                    ${escapeHtml(sum.model.name)}
                  </span>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center mb-space-lg bg-surface-container-low p-space-md rounded-xl">
                  <div class="md:col-span-5 relative overflow-hidden rounded-lg bg-surface shadow-sm">
                    <img alt="${escapeHtml(sum.model.name)}" class="w-full h-48 md:h-56 object-cover rounded-lg" referrerpolicy="no-referrer" src="${
                      IMAGES.checkoutProduct
                    }" />
                    <div class="absolute bottom-2 left-2 bg-secondary text-on-secondary px-2 py-1 rounded font-label-sm flex items-center gap-1 shadow">
                      <span class="material-symbols-outlined text-xs">sensors</span>
                      Inferencia Edge Neural
                    </div>
                  </div>
                  <div class="md:col-span-7 flex flex-col gap-space-xs">
                    <h3 class="font-title-md text-on-surface font-bold">Ecosphere ${escapeHtml(sum.model.name)}™</h3>
                    <p class="font-body-sm text-on-surface-variant">
                      Contenedor autogestionado con cámara hiperespectral y celda de carga de precisión. Clasifica plásticos PET, residuos orgánicos e inorgánicos con un 99.2% de certeza en 450 milisegundos.
                    </p>
                    <div class="grid grid-cols-3 gap-space-xs py-space-xs">
                      <div class="bg-surface-container-lowest p-2 rounded text-center">
                        <span class="font-label-sm text-secondary block font-bold">Precio Base</span>
                        <span class="font-title-md text-on-surface tabular-nums">${formatMXN(sum.model.price, 0)}</span>
                      </div>
                      <div class="bg-surface-container-lowest p-2 rounded text-center">
                        <span class="font-label-sm text-secondary block font-bold">Conectividad</span>
                        <span class="font-title-md text-on-surface">5G / LoRa</span>
                      </div>
                      <div class="bg-surface-container-lowest p-2 rounded text-center">
                        <span class="font-label-sm text-secondary block font-bold">Batería Solar</span>
                        <span class="font-title-md text-on-surface">72 hrs</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-xs">
                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="checkout-qty-input">Cantidad de Unidades</label>
                    <div class="flex items-center bg-surface rounded-lg p-1 shadow-sm">
                      <button type="button" id="checkout-qty-dec" aria-label="Disminuir una unidad" class="w-10 h-9 flex items-center justify-center rounded bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer">
                        <span class="material-symbols-outlined text-lg">remove</span>
                      </button>
                      <input id="checkout-qty-input" type="number" min="1" max="50" value="${sum.qty}" class="w-full text-center bg-transparent text-on-surface font-title-md focus:outline-none tabular-nums" />
                      <button type="button" id="checkout-qty-inc" aria-label="Aumentar una unidad" class="w-10 h-9 flex items-center justify-center rounded bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer">
                        <span class="material-symbols-outlined text-lg">add</span>
                      </button>
                    </div>
                  </div>

                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="checkout-finish">Acabado de Chasis</label>
                    <select id="checkout-finish" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer">
                      <option value="carbon" ${c.finish === 'carbon' ? 'selected' : ''}>Verde Bosque Orgánico (#2D6A4F)</option>
                      <option value="steel" ${c.finish === 'steel' ? 'selected' : ''}>Azul Océano PET (#1B4965)</option>
                      <option value="matte" ${c.finish === 'matte' ? 'selected' : ''}>Gris Industrial Anodizado</option>
                    </select>
                  </div>

                  <div class="flex flex-col gap-space-xs">
                    <label class="font-label-lg text-on-surface" for="checkout-partition">Partición Interior</label>
                    <select id="checkout-partition" class="w-full h-11 px-space-md rounded-lg bg-surface text-on-surface font-body-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary cursor-pointer">
                      <option value="dual" ${c.partition === 'dual' ? 'selected' : ''}>Doble tolva (Orgánico / Inorgánico)</option>
                      <option value="tri" ${c.partition === 'tri' ? 'selected' : ''}>Triple tolva (PET / Orgánico / Vidrio)</option>
                      <option value="quad" ${c.partition === 'quad' ? 'selected' : ''}>Cuádruple tolva ISO 14001</option>
                    </select>
                  </div>
                </div>
              </div>

              <!-- Ethical Complementary Service Toggle (NO default dark pattern) -->
              <div class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm relative overflow-hidden" role="region" aria-labelledby="service-toggle-heading">
                <div class="absolute left-0 top-0 bottom-0 w-2 ${c.serviceIncluded ? 'bg-tertiary' : 'bg-surface-variant'} transition-colors"></div>
                <div class="flex flex-col md:flex-row md:items-start justify-between gap-space-md pl-space-xs">
                  <div class="flex-1">
                    <div class="flex items-center gap-space-xs mb-1">
                      <span class="material-symbols-outlined material-symbols-filled text-tertiary text-xl">workspace_premium</span>
                      <span class="font-label-sm uppercase tracking-wider text-tertiary font-bold">Servicio Opcional e Independiente</span>
                    </div>
                    <h3 class="font-headline-sm text-on-surface mb-space-xs" id="service-toggle-heading">
                      ¿Deseas añadir Servicio de Mantenimiento y Garantía Extendida de Piezas?
                    </h3>
                    <p class="font-body-md text-on-surface-variant mb-space-sm">
                      Incluye calibración bimensual de espectrómetros ópticos, reemplazo ilimitado de actuadores neumáticos y atención técnica prioritaria in-situ con SLA garantizado de 4 horas.
                    </p>
                    <div class="flex flex-wrap items-center gap-space-xs text-on-surface-variant">
                      <span class="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-label-sm flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">bolt</span> SLA 4h en planta
                      </span>
                      <span class="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-label-sm flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">memory</span> Sensores de repuesto incluidos
                      </span>
                      <span class="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-label-sm flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">cancel</span> Cancelable en cualquier momento
                      </span>
                    </div>
                  </div>
                  <div class="text-right shrink-0 bg-surface-container-low p-space-md rounded-lg self-start">
                    <span class="font-label-sm text-secondary uppercase font-bold block">Tarifa mensual</span>
                    <span class="font-headline-md text-on-surface font-bold">$760<span class="text-label-md font-normal"> MXN/mes por unidad</span></span>
                  </div>
                </div>

                <div class="mt-space-lg bg-surface-container-low -mx-space-lg -mb-space-lg p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md">
                  <span class="font-label-lg text-on-surface font-bold">Seleccione su preferencia de servicio para esta orden:</span>
                  <div role="radiogroup" aria-label="Opción de Plan Preventivo de Mantenimiento" class="inline-flex flex-wrap p-1 rounded-lg bg-surface shadow-inner gap-1">
                    <button
                      type="button"
                      id="opt-service-no"
                      role="radio"
                      aria-checked="${!c.serviceIncluded}"
                      class="px-space-md py-2 rounded-lg font-label-md transition-all flex items-center gap-1.5 cursor-pointer ${
                        !c.serviceIncluded
                          ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }"
                    >
                      <span class="material-symbols-outlined text-base">close</span>
                      <span>NO, solo deseo adquirir el hardware Smart Bin IA</span>
                    </button>
                    <button
                      type="button"
                      id="opt-service-yes"
                      role="radio"
                      aria-checked="${c.serviceIncluded}"
                      class="px-space-md py-2 rounded-lg font-label-md transition-all flex items-center gap-1.5 cursor-pointer ${
                        c.serviceIncluded
                          ? 'bg-inverse-surface text-inverse-on-surface shadow-sm'
                          : 'text-on-surface-variant hover:text-on-surface'
                      }"
                    >
                      <span class="material-symbols-outlined text-base">check</span>
                      <span>SÍ, incluir Plan Preventivo de Mantenimiento</span>
                    </button>
                  </div>
                </div>
              </div>

              <div class="flex justify-between pt-space-sm">
                <button type="button" id="btn-back-step2" class="px-space-md py-2.5 bg-surface-container-high text-on-surface font-label-lg rounded-lg shadow-sm hover:bg-surface-container transition-all flex items-center gap-space-xs cursor-pointer">
                  <span class="material-symbols-outlined text-lg">arrow_back</span>
                  <span>Volver a Logística</span>
                </button>
                <button type="button" id="btn-focus-summary" class="px-space-lg py-2.5 bg-primary text-on-primary font-label-lg rounded-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center gap-space-xs cursor-pointer">
                  <span>Revisar Resumen y Concluir</span>
                  <span class="material-symbols-outlined text-lg">fact_check</span>
                </button>
              </div>
            </section>
          `
          }
        </div>

        <!-- RIGHT COLUMN: Sticky Order Summary -->
        <div class="lg:col-span-4 flex flex-col gap-space-md sticky top-20">
          <div id="checkout-summary-card" aria-label="Resumen de facturación y pedido" class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md" role="region">
            <div class="flex items-center justify-between pb-space-xs">
              <div class="flex items-center gap-space-xs">
                <span class="material-symbols-outlined text-primary text-xl">receipt_long</span>
                <h2 class="font-headline-sm text-on-surface">Resumen del Pedido</h2>
              </div>
              <span class="font-label-sm text-secondary font-bold uppercase tracking-wider">MXN ($)</span>
            </div>

            <div class="space-y-space-sm text-body-sm">
              <div class="flex justify-between items-start gap-space-sm">
                <div>
                  <span class="font-title-md text-on-surface block leading-tight">${escapeHtml(sum.model.name)}™</span>
                  <span class="font-label-sm text-on-surface-variant">${sum.qty} ${
                    sum.qty > 1 ? 'unidades' : 'unidad'
                  } · ${escapeHtml(finishLabels[c.finish] || 'Verde Bosque Orgánico')} ${
                    sum.hasFleetDiscount ? '(-12% flota)' : ''
                  }</span>
                </div>
                <span class="font-title-md text-on-surface font-semibold whitespace-nowrap tabular-nums">${formatMXN(
                  sum.hardwareTotal
                )}</span>
              </div>

              ${
                c.serviceIncluded
                  ? `
                <div class="flex justify-between items-start gap-space-sm bg-tertiary-fixed/30 p-space-xs rounded">
                  <div class="flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-tertiary text-base">build_circle</span>
                    <div>
                      <span class="font-label-md text-on-surface font-bold block">Plan Mantenimiento Preventivo</span>
                      <span class="font-label-sm text-on-surface-variant">Suscripción activa · ${sum.qty} u. ($760 MXN/u)</span>
                    </div>
                  </div>
                  <span class="font-label-lg text-on-surface font-bold whitespace-nowrap tabular-nums">${formatMXN(
                    sum.serviceMonthly
                  ).replace(' MXN', ' MXN/m')}</span>
                </div>
              `
                  : ''
              }

              <div class="flex justify-between items-center text-on-surface-variant pt-space-xs">
                <span class="flex items-center gap-1">
                  <span class="material-symbols-outlined text-sm">local_shipping</span>
                  Transporte técnico calibrado
                </span>
                <span class="font-label-md text-on-surface font-medium tabular-nums">${formatMXN(c.shippingCost)}</span>
              </div>

              <div class="flex justify-between items-center text-on-surface-variant">
                <span>Subtotal Imponible</span>
                <span class="font-label-md text-on-surface font-medium tabular-nums">${formatMXN(sum.subtotal)}</span>
              </div>

              <div class="flex justify-between items-center text-on-surface-variant">
                <span>IVA Desglosado (16%)</span>
                <span class="font-label-md text-on-surface font-medium tabular-nums">${formatMXN(sum.tax)}</span>
              </div>

              <div class="pt-space-md mt-space-xs bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
                <div class="flex justify-between items-baseline">
                  <span class="font-title-md text-on-surface font-bold">Total Inversión</span>
                  <span class="font-headline-md text-primary font-bold tabular-nums">${formatMXN(sum.grandTotal)}</span>
                </div>
                <div class="flex items-center justify-between text-on-surface-variant font-label-sm">
                  <span>Recargo mensual recurrente:</span>
                  <span class="font-semibold text-secondary tabular-nums">${
                    c.serviceIncluded ? formatMXN(sum.serviceMonthly) + '/mes' : '$0.00 MXN/mes'
                  }</span>
                </div>
              </div>
            </div>

            <div class="p-space-xs flex items-center gap-space-xs bg-surface-container rounded font-label-sm text-on-surface-variant">
              <span class="material-symbols-outlined text-primary text-base">sync_alt</span>
              <span>Sincronización en tiempo real con CRM Ecosphere</span>
            </div>

            <div class="flex flex-col gap-space-sm pt-space-xs">
              <button
                type="button"
                id="btn-complete-order"
                class="w-full py-3 px-space-md bg-primary text-on-primary font-label-lg rounded-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all flex items-center justify-center gap-space-xs cursor-pointer"
              >
                <span class="material-symbols-outlined text-xl">done_all</span>
                <span>Finalizar y Crear Registro en CRM</span>
              </button>
              <button
                type="button"
                id="btn-save-quote"
                class="w-full py-2.5 px-space-md bg-surface-container-lowest text-secondary font-label-lg rounded-lg shadow-sm hover:bg-surface-container-high transition-all flex items-center justify-center gap-space-xs cursor-pointer"
              >
                <span class="material-symbols-outlined text-lg">${c.quoteSavedId ? 'done' : 'bookmark'}</span>
                <span>${c.quoteSavedId ? `Cotización #${escapeHtml(c.quoteSavedId)} Guardada` : 'Guardar como Cotización Formal'}</span>
              </button>
            </div>

            <div class="flex items-center justify-center gap-space-md pt-space-xs font-label-sm text-outline">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">lock</span> SSL 256-bit</span>
              <span>·</span>
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-xs">gavel</span> Conforme LFPDPPP</span>
              <span>·</span>
              <span>Garantía Oficial 3 Años</span>
            </div>
          </div>

          <div class="bg-surface-container-low p-space-md rounded-xl shadow-sm flex items-center gap-space-md">
            <img alt="Ingeniera de Ventas Ecosphere" class="w-12 h-12 rounded-full object-cover shadow-sm" referrerpolicy="no-referrer" src="${
              IMAGES.avatarSalesEngineer
            }" />
            <div class="flex flex-col min-w-0 flex-1">
              <span class="font-label-md text-on-surface font-bold truncate">¿Dudas con la instalación?</span>
              <span class="font-body-sm text-on-surface-variant truncate">Soporte técnico directo disponible</span>
              <button type="button" id="btn-chat-sales-engineer" class="font-label-sm text-primary font-bold hover:underline flex items-center gap-1 mt-0.5 text-left cursor-pointer">
                <span class="material-symbols-outlined text-sm">forum</span> Chatear con Ingeniero de Ventas
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('button[data-checkout-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      c.step = Number(btn.getAttribute('data-checkout-step'));
      renderCheckoutView(container);
    });
  });

  const step1Form = document.getElementById('checkout-step1-form');
  if (step1Form) {
    const emailInput = document.getElementById('buyer-email');
    emailInput.addEventListener('input', (e) => {
      c.email = e.target.value;
      const valid = c.email.includes('@') && c.email.includes('.');
      const badge = document.getElementById('email-status-badge');
      if (badge) {
        badge.className = `font-label-sm ${valid ? 'text-primary font-semibold' : 'text-outline'} flex items-center gap-1`;
        badge.innerHTML = `<span class="material-symbols-outlined text-sm">${valid ? 'check_circle' : 'pending'}</span>${
          valid ? 'Válido' : 'Incompleto'
        }`;
      }
    });
    document.getElementById('buyer-fullname').addEventListener('input', (e) => (c.fullname = e.target.value));
    document.getElementById('buyer-phone').addEventListener('input', (e) => (c.phone = e.target.value));
    document.getElementById('comm-preference').addEventListener('change', (e) => (c.commPref = e.target.value));
    step1Form.addEventListener('submit', (e) => {
      e.preventDefault();
      c.step = 2;
      renderCheckoutView(container);
    });
  }

  const step2Form = document.getElementById('checkout-step2-form');
  if (step2Form) {
    document.getElementById('shipping-address').addEventListener('input', (e) => (c.address = e.target.value));
    document.getElementById('shipping-city').addEventListener('input', (e) => (c.city = e.target.value));
    document.getElementById('shipping-schedule').addEventListener('change', (e) => (c.schedule = e.target.value));
    document.getElementById('shipping-notes').addEventListener('input', (e) => (c.notes = e.target.value));
    document.getElementById('shipping-zip').addEventListener('input', (e) => {
      c.zip = e.target.value;
      c.shippingCost = c.zip.trim().length > 3 ? 700 + c.qty * 100 : 900;
      const prev = document.getElementById('shipping-cost-preview');
      if (prev) prev.textContent = formatMXN(c.shippingCost);
    });
    document.getElementById('btn-back-step1').addEventListener('click', () => {
      c.step = 1;
      renderCheckoutView(container);
    });
    step2Form.addEventListener('submit', (e) => {
      e.preventDefault();
      c.step = 3;
      renderCheckoutView(container);
    });
  }

  const qtyDec = document.getElementById('checkout-qty-dec');
  const qtyInc = document.getElementById('checkout-qty-inc');
  const qtyInput = document.getElementById('checkout-qty-input');
  if (qtyDec && qtyInc && qtyInput) {
    qtyDec.addEventListener('click', () => {
      c.qty = Math.max(1, c.qty - 1);
      c.shippingCost = c.zip.trim().length > 3 ? 700 + c.qty * 100 : 900;
      renderCheckoutView(container);
    });
    qtyInc.addEventListener('click', () => {
      c.qty = Math.min(50, c.qty + 1);
      c.shippingCost = c.zip.trim().length > 3 ? 700 + c.qty * 100 : 900;
      renderCheckoutView(container);
    });
    qtyInput.addEventListener('change', (e) => {
      c.qty = Math.max(1, Math.min(50, Number(e.target.value) || 1));
      renderCheckoutView(container);
    });
  }

  const finSel = document.getElementById('checkout-finish');
  if (finSel) finSel.addEventListener('change', (e) => { c.finish = e.target.value; renderCheckoutView(container); });
  const partSel = document.getElementById('checkout-partition');
  if (partSel) partSel.addEventListener('change', (e) => { c.partition = e.target.value; });

  const optNo = document.getElementById('opt-service-no');
  const optYes = document.getElementById('opt-service-yes');
  if (optNo) optNo.addEventListener('click', () => { c.serviceIncluded = false; renderCheckoutView(container); });
  if (optYes) optYes.addEventListener('click', () => { c.serviceIncluded = true; renderCheckoutView(container); });

  const backStep2 = document.getElementById('btn-back-step2');
  if (backStep2) backStep2.addEventListener('click', () => { c.step = 2; renderCheckoutView(container); });

  const focusSumBtn = document.getElementById('btn-focus-summary');
  if (focusSumBtn) {
    focusSumBtn.addEventListener('click', () => {
      document.getElementById('btn-complete-order')?.focus();
      document.getElementById('checkout-summary-card')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const saveQuoteBtn = document.getElementById('btn-save-quote');
  if (saveQuoteBtn) {
    saveQuoteBtn.addEventListener('click', () => {
      c.quoteSavedId = 'QT-' + Math.floor(100 + Math.random() * 900);
      showToast('Cotización Guardada', `Folio #${c.quoteSavedId} almacenado por 30 días.`, 'secondary');
      renderCheckoutView(container);
    });
  }

  const chatBtn = document.getElementById('btn-chat-sales-engineer');
  if (chatBtn) {
    chatBtn.addEventListener('click', () => {
      openModal(
        'Asistencia Técnica Directa — Ing. Mariana Robles',
        `
          <div class="flex flex-col gap-3">
            <div class="p-3 rounded-lg bg-surface-container-low text-body-sm">
              <strong class="text-on-surface block mb-1">Ing. Mariana Robles (Especialista Hardware):</strong>
              Hola, estoy disponible para validar requisitos eléctricos, ancho de rampa accesible o enlaces LoRaWAN para su pedido de ${sum.qty} unidades.
            </div>
            <textarea id="chat-msg-input" rows="3" placeholder="Escriba su consulta técnica..." class="w-full p-3 rounded-lg bg-surface text-on-surface border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary"></textarea>
          </div>
        `,
        `<button type="button" id="send-chat-eng" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Enviar Consulta</button>`
      );
      document.getElementById('send-chat-eng').addEventListener('click', () => {
        closeModal();
        showToast('Consulta Enviada', 'La Ing. Mariana Robles responderá en menos de 5 minutos.', 'primary');
      });
    });
  }

  const completeBtn = document.getElementById('btn-complete-order');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      const orderNum = 'ECO-2025-' + Math.floor(1000 + Math.random() * 9000);
      const newClientId = 'CL-' + Math.floor(9100 + Math.random() * 899);
      const newClient = {
        id: newClientId,
        name: c.fullname.trim() || 'Nueva Cuenta Corporativa',
        tier: 'Cuenta Nueva B2B',
        email: c.email,
        phone: c.phone,
        contactName: c.fullname.trim() || 'Representante Comercial',
        contactRole: 'Titular de Despliegue Smart Bin',
        address: c.address,
        fullAddress: `${c.address}, ${c.city}`,
        binsCount: sum.qty,
        binModel: sum.model.name,
        hasMaintenance: c.serviceIncluded,
        maintenanceLabel: c.serviceIncluded ? 'Mantenimiento Activo (SLA 4h)' : 'Sin Mantenimiento (Solo Hardware)',
        pendingDispatch: true,
        addressVerified: true,
        accessibilityShort: c.notes || 'Despacho estándar accesible',
        accessibilityChecklist: [
          c.notes || 'Rampa / acceso verificado en checkout',
          `Franja horaria: ${c.schedule === 'morning' ? '08:00 - 12:00' : '13:00 - 17:00'}`,
        ],
        syncStatus: `Orden ${orderNum} registrada`,
        syncPulse: true,
        capacityPct: '0.0%',
        sensorOnlinePct: 'Pendiente Activación',
        firmware: 'Firmware v3.4.2 Preinstalado',
        opportunity: c.serviceIncluded
          ? 'Cliente con cobertura SLA 4h activa desde el alta.'
          : 'Adquisición autónoma sin mantenimiento. Seguimiento de garantía base a 90 días.',
        opportunityAddon: '+ Kit Calibración NIR',
        interactions: [
          {
            icon: 'shopping_cart_checkout',
            tone: 'text-primary',
            title: `Alta desde Checkout (${orderNum})`,
            meta: `Hoy • ${formatMXN(sum.grandTotal)}`,
          },
        ],
      };

      appState.clients.unshift(newClient);
      appState.selectedClientId = newClientId;

      openModal(
        'Registro Generado Exitosamente en CRM',
        `
          <div class="flex flex-col gap-3">
            <p>La orden <strong class="text-on-surface">${orderNum}</strong> ha sido asentada con ID <strong class="text-primary">${newClientId}</strong> en el CRM y enviada a despacho logístico.</p>
            <div class="bg-surface-container-low p-3 rounded-lg flex flex-col gap-1.5 text-body-sm">
              <div class="flex justify-between"><span>Dispositivos:</span><strong class="text-on-surface">${sum.qty} x ${escapeHtml(
          sum.model.name
        )}</strong></div>
              <div class="flex justify-between"><span>Suscripción Preventiva:</span><strong class="text-on-surface">${
                c.serviceIncluded
                  ? `Plan Preventivo Activo (${formatMXN(sum.serviceMonthly)}/mes)`
                  : 'No añadida (Exclusivo Hardware)'
              }</strong></div>
              <div class="flex justify-between"><span>Total Facturado:</span><strong class="text-primary">${formatMXN(
                sum.grandTotal
              )}</strong></div>
            </div>
          </div>
        `,
        `
          <button type="button" id="modal-go-crm" class="px-4 py-2 rounded-lg bg-secondary text-on-secondary font-label-lg cursor-pointer">Ver Ficha en CRM</button>
          <button type="button" id="modal-accept-close" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Aceptar y Continuar</button>
        `
      );

      document.getElementById('modal-go-crm').addEventListener('click', () => {
        closeModal();
        navigateTo('crm-ventas');
      });
      document.getElementById('modal-accept-close').addEventListener('click', () => {
        closeModal();
        c.step = 1;
        renderCheckoutView(container);
      });
    });
  }
}

// ============================================================================
// 10. VISTA 5: CRM & ERP UNIFICADO
// ============================================================================

function getFilteredCrmClients() {
  const f = appState.crmFilter;
  if (f === 'maint') return appState.clients.filter((cl) => cl.hasMaintenance);
  if (f === 'hardware') return appState.clients.filter((cl) => !cl.hasMaintenance);
  if (f === 'verified') return appState.clients.filter((cl) => cl.addressVerified);
  if (f === 'pending') return appState.clients.filter((cl) => cl.pendingDispatch);
  return appState.clients;
}

function renderStatusPill(statusText, type) {
  if (type === 'ok') {
    return `<span class="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm font-semibold">
      <span class="w-1.5 h-1.5 rounded-full bg-primary"></span><span>${escapeHtml(statusText)}</span>
    </span>`;
  }
  if (type === 'warn') {
    return `<span class="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm font-semibold">
      <span class="w-1.5 h-1.5 rounded-full bg-tertiary"></span><span>${escapeHtml(statusText)}</span>
    </span>`;
  }
  return `<span class="inline-flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold">
    <span class="material-symbols-outlined text-xs">local_shipping</span><span>${escapeHtml(statusText)}</span>
  </span>`;
}

function renderCrmErpView(container) {
  const filteredClients = getFilteredCrmClients();
  const activeClient =
    appState.clients.find((c) => c.id === appState.selectedClientId) || filteredClients[0] || appState.clients[0];

  const totalHwStock = appState.hardwareInventory.reduce((acc, h) => acc + h.stock, 0);
  const totalPartsStock = SPARE_PARTS_CATALOG.reduce((acc, p) => acc + p.stock, 0);
  const totalStockUnits = totalHwStock + totalPartsStock;
  const totalHwStockValue = appState.hardwareInventory.reduce((acc, h) => acc + h.stock * h.unitCost, 0);
  const totalPartsStockValue = SPARE_PARTS_CATALOG.reduce((acc, p) => acc + p.stock * p.erpCost, 0);
  const totalStockValue = totalHwStockValue + totalPartsStockValue;

  const extraClientsCount = Math.max(0, appState.clients.length - INITIAL_CRM_CLIENTS.length);

  container.innerHTML = `
    <div class="flex flex-col w-full gap-space-xl">
      <!-- SECCIÓN 1: CRM -->
      <section class="flex flex-col gap-space-lg w-full">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
          <div class="flex flex-col gap-space-xs max-w-3xl">
            <div class="inline-flex items-center gap-space-xs self-start px-space-sm py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm uppercase tracking-wider">
              <span class="material-symbols-outlined material-symbols-filled text-sm">verified</span>
              <span>CONSOLA COMERCIAL &amp; FLOTA DISTRIBUIDA • WCAG AAA Compliance</span>
            </div>
            <h1 class="font-headline-lg text-on-surface tracking-tight">Gestión Comercial &amp; CRM de Clientes</h1>
            <p class="font-body-md text-on-surface-variant">
              Supervisión de cuentas corporativas, contratos telemétricos Smart Bin IA, direcciones de entrega verificadas y adopción de servicios de mantenimiento preventivo.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-space-sm shrink-0">
            <button type="button" id="btn-crm-export" class="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-lg transition-colors shadow-sm cursor-pointer">
              <span class="material-symbols-outlined text-lg">download</span>
              <span>Exportar Reporte BI</span>
            </button>
            <button type="button" id="btn-crm-new-sale" class="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-lg transition-colors shadow-sm cursor-pointer">
              <span class="material-symbols-outlined text-lg">add_circle</span>
              <span>+ Registrar Nueva Venta / Pedido</span>
            </button>
          </div>
        </div>

        <!-- 4 KPIs CRM -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">CLIENTES ACTIVOS</span>
              <div class="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                <span class="material-symbols-outlined material-symbols-filled text-2xl">corporate_fare</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg text-on-surface font-bold tabular-nums">${(1248 + extraClientsCount).toLocaleString('es-MX')}</span>
              <span class="px-space-xs py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm font-semibold">+14.2%</span>
            </div>
            <p class="font-body-sm text-on-surface-variant flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-primary"></span>
              <span>420 sedes corporativas con telemática activa</span>
            </p>
          </div>

          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">PEDIDOS EN TRÁNSITO</span>
              <div class="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                <span class="material-symbols-outlined material-symbols-filled text-2xl">local_shipping</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg text-on-surface font-bold tabular-nums">${86 + extraClientsCount}</span>
              <span class="px-space-xs py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm font-semibold">En Curso</span>
            </div>
            <p class="font-body-sm text-secondary flex items-center gap-1 font-medium">
              <span class="material-symbols-outlined text-base">accessible_forward</span>
              <span>100% rutas accesibles</span>
            </p>
          </div>

          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">ADOPCIÓN MANTENIMIENTO</span>
              <div class="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <span class="material-symbols-outlined material-symbols-filled text-2xl">verified_user</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg text-on-surface font-bold">42%</span>
              <span class="px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm font-semibold">Meta Trimestral</span>
            </div>
            <p class="font-body-sm text-on-surface-variant">Contratos preventivos con reemplazo por sensor óptico</p>
          </div>

          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">RESIDUOS CLASIFICADOS IA</span>
              <div class="w-10 h-10 rounded-lg bg-primary-fixed-dim flex items-center justify-center text-on-primary-fixed">
                <span class="material-symbols-outlined text-2xl">recycling</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg text-on-surface font-bold">384.6 Ton</span>
            </div>
            <p class="font-body-sm text-primary flex items-center gap-1 font-medium">
              <span class="material-symbols-outlined text-base">auto_awesome</span>
              <span>98.7% precisión en espectro PET/Orgánico</span>
            </p>
          </div>
        </div>

        <!-- Lista (65%) + Drawer (35%) -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
          <div class="lg:col-span-8 flex flex-col gap-space-md">
            <div class="flex flex-wrap items-center justify-between gap-space-sm p-space-sm rounded-xl bg-surface-container-lowest shadow-sm">
              <div class="flex flex-wrap items-center gap-space-xs">
                ${[
                  { id: 'all', label: `Todos (${1248 + extraClientsCount})` },
                  { id: 'maint', label: 'Con Mantenimiento (524)' },
                  { id: 'hardware', label: 'Solo Hardware (592)' },
                  { id: 'verified', label: 'Dirección Verificada (1,180)' },
                  { id: 'pending', label: 'Pendiente Despacho (46)' },
                ]
                  .map(
                    (f) => `
                  <button
                    type="button"
                    data-crm-filter="${f.id}"
                    class="px-space-sm py-1.5 rounded-full font-label-md transition-colors cursor-pointer ${
                      appState.crmFilter === f.id
                        ? 'bg-inverse-surface text-inverse-on-surface'
                        : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant'
                    }"
                  >
                    ${f.label}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <span class="font-label-sm text-outline px-space-xs">Mostrando ${filteredClients.length} clientes clave</span>
            </div>

            <div class="flex flex-col gap-space-sm">
              ${filteredClients
                .map((cl) => {
                  const selected = activeClient && activeClient.id === cl.id;
                  return `
                  <article
                    data-client-card="${cl.id}"
                    class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm ${
                      selected ? 'ring-2 ring-primary' : 'hover:shadow-md'
                    } flex flex-col gap-space-sm transition-all cursor-pointer"
                  >
                    <div class="flex flex-wrap items-start justify-between gap-space-xs">
                      <div class="flex flex-col gap-1">
                        <div class="flex items-center gap-space-xs flex-wrap">
                          <h3 class="font-headline-sm text-on-surface font-semibold">${escapeHtml(cl.name)}</h3>
                          <span class="px-space-xs py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm">Email Validado</span>
                          <span class="px-space-xs py-0.5 rounded-full ${
                            cl.hasMaintenance
                              ? 'bg-secondary-fixed text-on-secondary-fixed'
                              : 'bg-surface-container-highest text-on-surface-variant'
                          } font-label-sm">${escapeHtml(cl.maintenanceLabel)}</span>
                          ${
                            cl.pendingDispatch
                              ? '<span class="px-space-xs py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm">Despacho Pendiente</span>'
                              : ''
                          }
                        </div>
                        <div class="flex flex-wrap items-center gap-space-md text-on-surface-variant font-body-sm mt-0.5">
                          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-base text-secondary">mail</span> ${escapeHtml(
                            cl.email
                          )}</span>
                          <span class="flex items-center gap-1"><span class="material-symbols-outlined text-base text-secondary">call</span> ${escapeHtml(
                            cl.phone
                          )}</span>
                        </div>
                      </div>
                      ${
                        selected
                          ? '<span class="px-space-xs py-1 rounded bg-primary-container text-on-primary-container font-label-sm font-semibold uppercase">Ficha Activa</span>'
                          : ''
                      }
                    </div>

                    <div class="p-space-sm rounded-lg bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
                      <div class="flex items-center gap-space-xs text-on-surface font-body-sm">
                        <span class="material-symbols-outlined ${selected ? 'text-primary' : 'text-secondary'} text-lg">location_on</span>
                        <span class="font-medium">${escapeHtml(cl.address)}</span>
                      </div>
                      <div class="flex items-center gap-space-xs font-label-md ${
                        selected ? 'text-primary' : 'text-secondary'
                      } bg-surface-container-lowest px-space-sm py-1 rounded">
                        <span class="material-symbols-outlined text-base">inventory_2</span>
                        <span class="font-semibold">${cl.binsCount} Smart Bins IA</span>
                        <span class="text-on-surface-variant font-normal">(${escapeHtml(cl.binModel)})</span>
                      </div>
                    </div>

                    <div class="flex items-start gap-space-xs p-space-xs px-space-sm rounded ${
                      cl.hasMaintenance
                        ? 'bg-secondary-container/30 text-on-surface'
                        : 'bg-surface-container-high text-on-surface'
                    } font-body-sm">
                      <span class="material-symbols-outlined ${cl.hasMaintenance ? 'text-secondary' : 'text-outline'} text-base shrink-0 mt-0.5">accessible</span>
                      <span><strong>Entrega Accesible:</strong> ${escapeHtml(cl.accessibilityShort)}</span>
                    </div>

                    <div class="flex items-center justify-between text-on-surface-variant font-label-sm pt-space-xs">
                      <span class="flex items-center gap-1">
                        ${cl.syncPulse ? '<span class="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>' : ''}
                        ${escapeHtml(cl.syncStatus)}
                      </span>
                      <span class="font-mono text-outline">ID: ${escapeHtml(cl.id)}</span>
                    </div>
                  </article>
                `;
                })
                .join('')}
            </div>
          </div>

          <!-- Sticky Drawer -->
          <aside class="lg:col-span-4 flex flex-col gap-space-md p-space-md rounded-xl bg-surface-container-lowest shadow-md sticky top-20">
            <div class="flex items-center justify-between pb-space-sm">
              <div class="flex items-center gap-space-xs">
                <span class="w-2.5 h-2.5 rounded-full bg-primary animate-ping"></span>
                <span class="font-label-sm font-bold uppercase tracking-wider text-primary">FICHA COMERCIAL ACTIVA</span>
              </div>
              <span class="font-label-sm text-outline">Sincronizado</span>
            </div>

            <div class="flex flex-col gap-1">
              <h2 class="font-headline-sm text-on-surface font-bold leading-snug">${escapeHtml(activeClient.name)}</h2>
              <span class="font-label-md text-secondary font-medium">ID Cliente: ${escapeHtml(activeClient.id)} • ${escapeHtml(
    activeClient.tier
  )}</span>
            </div>

            <div class="p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-space-xs">
              <div class="flex items-center justify-between">
                <span class="font-label-sm text-on-surface-variant uppercase font-semibold">Contacto Principal</span>
                <span class="inline-flex items-center gap-0.5 text-primary font-label-sm"><span class="material-symbols-outlined text-sm">verified</span> Verificado</span>
              </div>
              <span class="font-title-md text-on-surface font-semibold">${escapeHtml(activeClient.contactName)}</span>
              <span class="font-body-sm text-on-surface-variant">${escapeHtml(activeClient.contactRole)}</span>
              <div class="flex flex-col gap-1 pt-1 text-on-surface font-body-sm">
                <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-secondary text-sm">mail</span> ${escapeHtml(
                  activeClient.email
                )}</span>
                <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-secondary text-sm">call</span> ${escapeHtml(
                  activeClient.phone
                )}</span>
              </div>
            </div>

            <div class="flex flex-col gap-space-xs">
              <span class="font-label-sm text-on-surface-variant uppercase font-semibold">Dirección &amp; Logística Accesible</span>
              <p class="font-body-sm text-on-surface">${escapeHtml(activeClient.fullAddress)}</p>
              <div class="flex flex-col gap-1 mt-1 p-space-sm rounded-lg bg-surface-container-low text-body-sm">
                ${activeClient.accessibilityChecklist
                  .map(
                    (chk) => `
                  <div class="flex items-center gap-1.5 text-primary">
                    <span class="material-symbols-outlined text-base">check_circle</span>
                    <span class="text-on-surface">${escapeHtml(chk)}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="flex flex-col gap-space-xs">
              <div class="flex items-center justify-between">
                <span class="font-label-sm text-on-surface-variant uppercase font-semibold">Parque de Dispositivos</span>
                <span class="font-label-md text-primary font-bold">${activeClient.binsCount} Unidades</span>
              </div>
              <div class="grid grid-cols-2 gap-space-xs p-space-sm rounded-lg bg-surface-container-low text-center">
                <div class="flex flex-col">
                  <span class="font-label-sm text-on-surface-variant">Capacidad Promedio</span>
                  <span class="font-title-md text-on-surface font-bold">${escapeHtml(activeClient.capacityPct)}</span>
                </div>
                <div class="flex flex-col">
                  <span class="font-label-sm text-on-surface-variant">Sensor Óptico IA</span>
                  <span class="font-title-md text-primary font-bold">${escapeHtml(activeClient.sensorOnlinePct)}</span>
                </div>
              </div>
              <span class="font-label-sm text-outline text-right">${escapeHtml(activeClient.firmware)}</span>
            </div>

            <div class="p-space-sm rounded-lg bg-tertiary-fixed/30 flex flex-col gap-space-xs">
              <div class="flex items-center gap-1.5 text-tertiary font-label-md font-bold">
                <span class="material-symbols-outlined text-lg">lightbulb</span>
                <span>Oportunidad Ética de Servicio</span>
              </div>
              <p class="font-body-sm text-on-surface">${escapeHtml(activeClient.opportunity)}</p>
              <div class="flex items-center gap-space-xs pt-1">
                <button type="button" id="btn-drawer-addon" class="flex-1 py-1.5 px-space-xs rounded bg-surface-container-lowest text-tertiary hover:bg-tertiary-fixed font-label-sm font-semibold transition-colors text-center cursor-pointer">
                  ${escapeHtml(activeClient.opportunityAddon)}
                </button>
                <button type="button" id="btn-drawer-quote" class="flex-1 py-1.5 px-space-xs rounded bg-tertiary hover:bg-tertiary-container text-on-tertiary font-label-sm font-semibold transition-colors text-center cursor-pointer">
                  Enviar Cotización Sugerida
                </button>
              </div>
            </div>

            <div class="flex flex-col gap-space-xs">
              <span class="font-label-sm text-on-surface-variant uppercase font-semibold">Bitácora de Interacciones</span>
              <div class="flex flex-col gap-space-xs text-body-sm">
                ${activeClient.interactions
                  .map(
                    (it) => `
                  <div class="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
                    <span class="material-symbols-outlined ${it.tone} text-base mt-0.5">${it.icon}</span>
                    <div class="flex flex-col">
                      <span class="font-medium text-on-surface">${escapeHtml(it.title)}</span>
                      <span class="font-label-sm text-on-surface-variant">${escapeHtml(it.meta)}</span>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="flex items-center gap-space-sm pt-space-xs">
              <button type="button" id="btn-drawer-call" class="flex-1 py-2 rounded bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-base">call</span>
                <span>Registrar Llamada</span>
              </button>
              <button type="button" id="btn-drawer-sla" class="flex-1 py-2 rounded bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-md font-semibold transition-colors flex items-center justify-center gap-1 cursor-pointer">
                <span class="material-symbols-outlined text-base">assignment_add</span>
                <span>Crear Ticket SLA</span>
              </button>
            </div>
          </aside>
        </div>
      </section>

      <!-- SEPARADOR -->
      <div class="relative py-space-sm flex items-center justify-center w-full my-space-xs">
        <div aria-hidden="true" class="absolute inset-0 flex items-center">
          <div class="w-full h-px bg-surface-container-highest"></div>
        </div>
        <div class="relative px-space-md py-1 rounded-full bg-surface-container-lowest shadow-sm flex items-center gap-space-xs text-secondary">
          <span class="material-symbols-outlined text-base text-primary">link</span>
          <span class="font-label-sm uppercase tracking-wider font-semibold">Suministro &amp; Existencias vinculadas a la demanda comercial</span>
          <span class="material-symbols-outlined text-base text-primary">inventory</span>
        </div>
      </div>

      <!-- SECCIÓN 2: ERP -->
      <section class="flex flex-col gap-space-lg w-full">
        <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
          <div class="flex flex-col gap-space-xs max-w-3xl">
            <div class="inline-flex items-center gap-space-xs self-start px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm uppercase tracking-wider">
              <span class="material-symbols-outlined text-sm">sync_alt</span>
              <span>ERP CORPORATIVO • CADENA DE SUMINISTRO CIRCULAR • Sincronizado con almacén central</span>
            </div>
            <h2 class="font-headline-lg text-on-surface tracking-tight">Control de Inventario &amp; Abastecimiento ERP</h2>
            <p class="font-body-md text-on-surface-variant">
              Monitoreo en tiempo real de unidades Smart Bin IA ensambladas, existencias críticas de componentes mecatrónicos y emisión de órdenes de compra automatizadas vinculadas al CRM.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-space-sm shrink-0">
            <button type="button" id="btn-erp-demand" class="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-lg transition-colors shadow-sm cursor-pointer">
              <span class="material-symbols-outlined text-lg">insights</span>
              <span>Consultar Demanda CRM</span>
            </button>
            <button type="button" id="btn-erp-new-po" class="inline-flex items-center gap-space-xs px-space-md py-2.5 rounded bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-label-lg transition-colors shadow-sm cursor-pointer">
              <span class="material-symbols-outlined text-lg">post_add</span>
              <span>+ Nueva Orden de Compra</span>
            </button>
          </div>
        </div>

        <!-- 3 Tarjetas ERP -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">TOTAL DE UNIDADES / ÍTEMS</span>
              <div class="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                <span class="material-symbols-outlined material-symbols-filled text-2xl">inventory</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg text-on-surface font-bold tabular-nums">${totalStockUnits}</span>
              <span class="font-body-sm text-on-surface-variant">unidades físicas</span>
            </div>
            <div class="flex items-center gap-space-md font-body-sm pt-space-xs">
              <span class="flex items-center gap-1 text-primary font-medium"><span class="w-2 h-2 rounded-full bg-primary"></span> ${totalHwStock} Bins Ensamblados</span>
              <span class="flex items-center gap-1 text-secondary font-medium"><span class="w-2 h-2 rounded-full bg-secondary"></span> ${totalPartsStock} Piezas de repuesto</span>
            </div>
          </div>

          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">ALERTAS DE REPOSICIÓN</span>
              <div class="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <span class="material-symbols-outlined material-symbols-filled text-2xl">warning</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs">
              <span class="font-headline-lg font-bold text-tertiary">4</span>
              <span class="font-body-sm text-on-surface-variant">ítems con atención urgente</span>
            </div>
            <div class="flex items-center gap-space-md font-body-sm pt-space-xs">
              <span class="px-space-xs py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed font-label-sm font-semibold">2 Stock Bajo</span>
              <span class="px-space-xs py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold">2 En Tránsito (Aduana)</span>
            </div>
          </div>

          <div class="flex flex-col justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm gap-space-sm">
            <div class="flex items-start justify-between">
              <span class="font-label-md text-on-surface-variant uppercase tracking-wider">VALOR ESTIMADO EN STOCK</span>
              <div class="w-10 h-10 rounded-lg bg-primary-fixed-dim flex items-center justify-center text-on-primary-fixed">
                <span class="material-symbols-outlined text-2xl">payments</span>
              </div>
            </div>
            <div class="flex items-baseline gap-space-xs flex-wrap">
              <span class="font-headline-lg text-on-surface font-bold tabular-nums">${formatMXN(totalStockValue, 0)}</span>
              <span class="px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm font-semibold">Valuación FIFO</span>
            </div>
            <div class="flex items-center justify-between text-body-sm text-on-surface-variant pt-space-xs tabular-nums">
              <span>Modelos: ${formatMXN(totalHwStockValue, 0)}</span>
              <span>Repuestos: ${formatMXN(totalPartsStockValue, 0)}</span>
            </div>
          </div>
        </div>

        <!-- Tabla 1: Hardware Terminado -->
        <div class="flex flex-col rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <div class="p-space-md flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low">
            <div class="flex items-center gap-space-sm">
              <span class="material-symbols-outlined text-primary text-xl">precision_manufacturing</span>
              <h3 class="font-title-md text-on-surface font-bold">Inventario de Hardware Terminado • Modelos Smart Bin IA</h3>
              <span class="px-space-xs py-0.5 rounded bg-primary-fixed text-on-primary-fixed font-label-sm font-semibold">3 Modelos Activos</span>
            </div>
            <button type="button" id="btn-erp-goto-catalog" class="font-label-md text-secondary hover:text-primary transition-colors flex items-center gap-1 font-semibold cursor-pointer">
              <span>Ver Fichas Técnicas en Catálogo</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left font-body-md min-w-[700px]">
              <thead class="bg-surface-container text-on-surface-variant font-label-sm uppercase tracking-wider">
                <tr>
                  <th class="py-space-sm px-space-md">MODELO &amp; ESPECIFICACIÓN</th>
                  <th class="py-space-sm px-space-md">STOCK ACTUAL</th>
                  <th class="py-space-sm px-space-md">COSTO UNITARIO</th>
                  <th class="py-space-sm px-space-md">ESTADO DE ABASTECIMIENTO</th>
                  <th class="py-space-sm px-space-md text-right">ACCIÓN CRM / LOGÍSTICA</th>
                </tr>
              </thead>
              <tbody class="text-on-surface">
                ${appState.hardwareInventory
                  .map((hw) => {
                    const catalogPrice = CATALOG_MODELS[hw.modelKey]?.price || 0;
                    return `
                  <tr class="hover:bg-surface-container-low transition-colors">
                    <td class="py-space-md px-space-md">
                      <div class="flex flex-col">
                        <span class="font-title-md font-semibold text-on-surface">${escapeHtml(hw.name)}</span>
                        <span class="font-body-sm text-on-surface-variant">${escapeHtml(hw.spec)}</span>
                      </div>
                    </td>
                    <td class="py-space-md px-space-md">
                      <div class="flex flex-col">
                        <span class="font-title-md font-bold ${hw.statusType === 'warn' ? 'text-tertiary' : 'text-on-surface'}">${hw.stock} unidades</span>
                        ${hw.stockNote ? `<span class="font-label-sm text-outline">${escapeHtml(hw.stockNote)}</span>` : ''}
                      </div>
                    </td>
                    <td class="py-space-md px-space-md font-mono text-on-surface tabular-nums">
                      <span>${formatMXN(hw.unitCost)}</span>
                      ${
                        catalogPrice > 0
                          ? `<span class="block font-sans font-label-sm text-on-surface-variant">PVP catálogo: ${formatMXN(
                              catalogPrice,
                              0
                            )}</span>`
                          : ''
                      }
                    </td>
                    <td class="py-space-md px-space-md">${renderStatusPill(hw.status, hw.statusType)}</td>
                    <td class="py-space-md px-space-md text-right">
                      <button
                        type="button"
                        data-hw-action="${hw.id}"
                        class="${
                          hw.actionType === 'reorder'
                            ? 'px-space-sm py-1 rounded bg-tertiary hover:bg-tertiary-container text-on-tertiary font-label-sm font-semibold'
                            : 'font-label-md text-secondary hover:text-primary font-semibold inline-flex items-center gap-1'
                        } transition-colors cursor-pointer"
                      >
                        <span>${escapeHtml(hw.actionLabel)}</span>
                        ${hw.actionType !== 'reorder' ? '<span class="material-symbols-outlined text-sm">arrow_forward</span>' : ''}
                      </button>
                    </td>
                  </tr>
                `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tabla 2: Piezas de Repuesto -->
        <div class="flex flex-col rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <div class="p-space-md flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low">
            <div class="flex items-center gap-space-sm">
              <span class="material-symbols-outlined text-secondary text-xl">build_circle</span>
              <h3 class="font-title-md text-on-surface font-bold">Inventario de Piezas de Repuesto • Mantenimiento Crítico</h3>
              <span class="px-space-xs py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm font-semibold">4 Módulos Esenciales</span>
            </div>
            <button type="button" id="btn-erp-goto-maint" class="font-label-md text-secondary hover:text-primary transition-colors flex items-center gap-1 font-semibold cursor-pointer">
              <span>Ver Órdenes de Mantenimiento Activas</span>
              <span class="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left font-body-md min-w-[700px]">
              <thead class="bg-surface-container text-on-surface-variant font-label-sm uppercase tracking-wider">
                <tr>
                  <th class="py-space-sm px-space-md">PIEZA / COMPONENTE</th>
                  <th class="py-space-sm px-space-md">STOCK ACTUAL</th>
                  <th class="py-space-sm px-space-md">COSTO UNITARIO</th>
                  <th class="py-space-sm px-space-md">ESTADO DE ABASTECIMIENTO</th>
                  <th class="py-space-sm px-space-md text-right">PROTOCOLO / SLA</th>
                </tr>
              </thead>
              <tbody class="text-on-surface">
                ${SPARE_PARTS_CATALOG.map(
                  (part) => `
                  <tr class="hover:bg-surface-container-low transition-colors">
                    <td class="py-space-md px-space-md">
                      <div class="flex flex-col">
                        <span class="font-title-md font-semibold text-on-surface">${escapeHtml(part.name)}</span>
                        <span class="font-body-sm text-on-surface-variant">${escapeHtml(part.shortDesc)}</span>
                      </div>
                    </td>
                    <td class="py-space-md px-space-md">
                      <div class="flex flex-col">
                        <span class="font-title-md font-bold ${part.statusType === 'warn' ? 'text-tertiary' : 'text-on-surface'}">${part.stock} unidades</span>
                        ${part.stockNote ? `<span class="font-label-sm text-tertiary font-semibold">${escapeHtml(part.stockNote)}</span>` : ''}
                      </div>
                    </td>
                    <td class="py-space-md px-space-md font-mono text-on-surface tabular-nums">${formatMXN(part.erpCost)}</td>
                    <td class="py-space-md px-space-md">${renderStatusPill(part.status, part.statusType)}</td>
                    <td class="py-space-md px-space-md text-right font-label-md font-semibold ${
                      part.statusType === 'ok' ? 'text-primary' : part.statusType === 'warn' ? 'text-tertiary' : 'text-secondary'
                    }">${escapeHtml(part.sla)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Tabla 3: Órdenes de Compra -->
        <div class="flex flex-col rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
          <div class="p-space-md flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-low">
            <div class="flex items-center gap-space-sm">
              <span class="material-symbols-outlined text-primary text-xl">shopping_cart</span>
              <h3 class="font-title-md text-on-surface font-bold">Reabastecimiento • Órdenes de Compra a Fabricantes</h3>
              <span class="px-space-xs py-0.5 rounded bg-surface-container-highest text-on-surface font-label-sm">Mostrando ${appState.purchaseOrders.length} órdenes recientes</span>
            </div>
            <span class="font-label-md text-outline font-medium">Integración con EDI / Proveedores de la UE</span>
          </div>
          <div class="w-full overflow-x-auto">
            <table class="w-full text-left font-body-md min-w-[700px]">
              <thead class="bg-surface-container text-on-surface-variant font-label-sm uppercase tracking-wider">
                <tr>
                  <th class="py-space-sm px-space-md">CÓDIGO DE ORDEN</th>
                  <th class="py-space-sm px-space-md">ÍTEM / MODELO SOLICITADO</th>
                  <th class="py-space-sm px-space-md">CANTIDAD SOLICITADA</th>
                  <th class="py-space-sm px-space-md">PROVEEDOR • FECHA</th>
                  <th class="py-space-sm px-space-md">ESTADO DE LA ORDEN</th>
                  <th class="py-space-sm px-space-md text-right">ACCIÓN</th>
                </tr>
              </thead>
              <tbody class="text-on-surface">
                ${appState.purchaseOrders
                  .map(
                    (po) => `
                  <tr class="hover:bg-surface-container-low transition-colors">
                    <td class="py-space-md px-space-md font-mono font-bold text-on-surface">${escapeHtml(po.code)}</td>
                    <td class="py-space-md px-space-md font-medium text-on-surface">${escapeHtml(po.item)}</td>
                    <td class="py-space-md px-space-md font-semibold text-on-surface">${escapeHtml(po.qty)}</td>
                    <td class="py-space-md px-space-md">
                      <div class="flex flex-col">
                        <span class="font-semibold text-on-surface">${escapeHtml(po.supplier)}</span>
                        <span class="font-label-sm text-on-surface-variant">${escapeHtml(po.date)}</span>
                      </div>
                    </td>
                    <td class="py-space-md px-space-md">${renderStatusPill(po.status, po.statusType)}</td>
                    <td class="py-space-md px-space-md text-right">
                      <button type="button" data-po-code="${escapeHtml(po.code)}" class="font-label-md text-secondary hover:text-primary transition-colors font-semibold cursor-pointer">
                        ${escapeHtml(po.actionLabel)}
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('button[data-crm-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.crmFilter = btn.getAttribute('data-crm-filter');
      renderCrmErpView(container);
    });
  });

  container.querySelectorAll('article[data-client-card]').forEach((card) => {
    card.addEventListener('click', () => {
      appState.selectedClientId = card.getAttribute('data-client-card');
      renderCrmErpView(container);
    });
  });

  document.getElementById('btn-crm-new-sale')?.addEventListener('click', () => {
    navigateTo('gestion-de-pedidos-checkout');
  });

  document.getElementById('btn-crm-export')?.addEventListener('click', () => {
    const csvRows = [
      ['ID', 'Cliente', 'Correo', 'Teléfono', 'Equipos', 'Mantenimiento'].join(','),
      ...appState.clients.map((cl) =>
        [cl.id, `"${cl.name}"`, cl.email, `"${cl.phone}"`, cl.binsCount, `"${cl.maintenanceLabel}"`].join(',')
      ),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ecosphere_CRM_Clientes.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Reporte CRM Exportado', `${appState.clients.length} cuentas exportadas a CSV.`, 'primary');
  });

  document.getElementById('btn-drawer-addon')?.addEventListener('click', () => {
    showToast('Módulo Sugerido Agregado', `${activeClient.opportunityAddon} añadido a borrador para ${activeClient.name}.`, 'secondary');
  });

  document.getElementById('btn-drawer-quote')?.addEventListener('click', () => {
    showToast('Cotización Sugerida Enviada', `Propuesta enviada a ${activeClient.email}.`, 'primary');
  });

  document.getElementById('btn-drawer-call')?.addEventListener('click', () => {
    activeClient.interactions.unshift({
      icon: 'phone_callback',
      tone: 'text-primary',
      title: 'Llamada de Seguimiento Comercial',
      meta: 'Ahora • Elena Domínguez',
    });
    showToast('Llamada Registrada', `Bitácora actualizada para ${activeClient.name}.`, 'primary');
    renderCrmErpView(container);
  });

  document.getElementById('btn-drawer-sla')?.addEventListener('click', () => {
    navigateTo('servicios-de-mantenimiento');
  });

  document.getElementById('btn-erp-demand')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.getElementById('btn-erp-goto-catalog')?.addEventListener('click', () => {
    navigateTo('catalogo-smart-bin-ia');
  });

  document.getElementById('btn-erp-goto-maint')?.addEventListener('click', () => {
    navigateTo('servicios-de-mantenimiento');
  });

  container.querySelectorAll('button[data-hw-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hwId = btn.getAttribute('data-hw-action');
      const hw = appState.hardwareInventory.find((h) => h.id === hwId);
      if (!hw) return;
      if (hw.actionType === 'link') {
        appState.checkout.modelKey = 'office';
        navigateTo('gestion-de-pedidos-checkout');
      } else if (hw.actionType === 'reorder') {
        const code = 'PO-2025-' + Math.floor(100 + Math.random() * 899);
        appState.purchaseOrders.unshift({
          code,
          item: hw.name,
          qty: '25 unidades',
          supplier: 'Ecosphere Advanced Hardware Lab',
          date: 'Hoy',
          status: 'En Producción',
          statusType: 'warn',
          actionLabel: 'Ver Factura & SLA',
        });
        showToast('Reorden Emitida', `Orden ${code} generada para 25 x ${hw.name}.`, 'primary');
        renderCrmErpView(container);
      } else {
        showToast('Lote en Tránsito #LOT-409', `${hw.name}: llegada estimada al almacén central en 48 horas.`, 'secondary');
      }
    });
  });

  container.querySelectorAll('button[data-po-code]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.getAttribute('data-po-code');
      const po = appState.purchaseOrders.find((p) => p.code === code);
      if (!po) return;
      openModal(
        `Detalle de Orden ${po.code}`,
        `
          <div class="flex flex-col gap-2 text-body-sm bg-surface-container-low p-3 rounded-lg">
            <div class="flex justify-between"><span>Ítem:</span><strong class="text-on-surface">${escapeHtml(po.item)}</strong></div>
            <div class="flex justify-between"><span>Cantidad:</span><strong class="text-on-surface">${escapeHtml(po.qty)}</strong></div>
            <div class="flex justify-between"><span>Proveedor:</span><strong class="text-on-surface">${escapeHtml(po.supplier)}</strong></div>
            <div class="flex justify-between"><span>Fecha:</span><strong class="text-on-surface">${escapeHtml(po.date)}</strong></div>
            <div class="flex justify-between"><span>Estatus:</span><strong class="text-primary">${escapeHtml(po.status)}</strong></div>
          </div>
        `,
        `<button type="button" id="close-po-modal" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Cerrar</button>`
      );
      document.getElementById('close-po-modal').addEventListener('click', closeModal);
    });
  });

  document.getElementById('btn-erp-new-po')?.addEventListener('click', () => {
    openModal(
      'Nueva Orden de Compra a Fabricante',
      `
        <form id="new-po-form" class="flex flex-col gap-3">
          <div>
            <label class="font-label-md text-on-surface block mb-1" for="po-item-input">Ítem o Modelo</label>
            <input id="po-item-input" required type="text" value="Smart Bin IA Enterprise (120L)" class="w-full h-10 px-3 rounded-lg bg-surface text-on-surface border border-outline-variant/40" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="font-label-md text-on-surface block mb-1" for="po-qty-input">Cantidad</label>
              <input id="po-qty-input" required type="number" min="1" value="30" class="w-full h-10 px-3 rounded-lg bg-surface text-on-surface border border-outline-variant/40" />
            </div>
            <div>
              <label class="font-label-md text-on-surface block mb-1" for="po-supplier-input">Proveedor</label>
              <input id="po-supplier-input" required type="text" value="Ecosphere Hardware Lab" class="w-full h-10 px-3 rounded-lg bg-surface text-on-surface border border-outline-variant/40" />
            </div>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button type="submit" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Emitir Orden</button>
          </div>
        </form>
      `
    );

    document.getElementById('new-po-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const itemVal = document.getElementById('po-item-input').value.trim();
      const qtyVal = document.getElementById('po-qty-input').value.trim();
      const supVal = document.getElementById('po-supplier-input').value.trim();
      const code = 'PO-2025-' + Math.floor(100 + Math.random() * 899);
      appState.purchaseOrders.unshift({
        code,
        item: itemVal,
        qty: `${qtyVal} unidades`,
        supplier: supVal,
        date: 'Hoy',
        status: 'En Producción',
        statusType: 'warn',
        actionLabel: 'Ver Factura & SLA',
      });
      closeModal();
      showToast('Orden de Compra Emitida', `${code} registrada y enviada vía EDI.`, 'primary');
      renderCrmErpView(container);
    });
  });
}

// ============================================================================
// 11. VISTA 5: SERVICIOS DE MANTENIMIENTO
// ============================================================================

function renderMaintenanceView(container) {
  const isAnual = appState.maintBilling === 'anual';
  const preventivoPrice = isAnual ? '$760' : '$900';
  const enterprisePrice = isAnual ? '$1,440' : '$1,700';

  const cartTotal = appState.partsCart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const cartCount = appState.partsCart.reduce((acc, item) => acc + item.qty, 0);

  container.innerHTML = `
    <div class="flex flex-col w-full gap-space-xl">
      <!-- Top Transparency Header -->
      <section class="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-xl shadow-sm">
        <div aria-hidden="true" class="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-secondary-fixed/30 blur-3xl pointer-events-none"></div>
        <div aria-hidden="true" class="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-primary-fixed/20 blur-2xl pointer-events-none"></div>

        <div class="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg">
          <div class="max-w-3xl flex flex-col gap-space-xs">
            <div class="flex items-center gap-space-sm flex-wrap">
              <span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md">
                <span class="material-symbols-outlined text-base">verified</span>
                Ingeniería Certificada EcoSphere Hardware
              </span>
              <span class="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-md">
                SLA Industrial: 99.8% Disponibilidad
              </span>
            </div>
            <h1 class="font-headline-lg text-on-surface tracking-tight mt-space-xs">
              Servicio Técnico Especializado &amp; Mantenimiento Preventivo para Smart Bin IA
            </h1>
            <div class="flex items-start gap-space-sm mt-space-sm p-space-md rounded-lg bg-surface-container-low text-on-surface-variant">
              <span aria-hidden="true" class="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
              <p class="font-body-md leading-relaxed text-on-surface-variant">
                <strong class="font-title-md text-on-surface">Compromiso ético y autonomía del cliente:</strong>
                Este es un servicio complementario no obligatorio. Tú decides libremente cuándo, cómo y con qué nivel de cobertura cuidar tus equipos. Nuestros contenedores inteligentes mantienen su garantía estándar de fábrica independientemente del plan contratado.
              </p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row lg:flex-col gap-space-sm shrink-0 w-full sm:w-auto">
            <a href="#solicitud-reparacion" class="inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-lg bg-primary text-on-primary font-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-all">
              <span class="material-symbols-outlined text-lg">home_repair_service</span>
              Reportar Incidencia o Falla
            </a>
            <a href="#catalogo-repuestos" class="inline-flex items-center justify-center gap-space-sm px-space-lg py-3 rounded-lg bg-surface-container-high text-on-surface font-label-lg hover:bg-surface-container-highest transition-colors">
              <span class="material-symbols-outlined text-lg">precision_manufacturing</span>
              Ver Despiece &amp; Refacciones
            </a>
          </div>
        </div>
      </section>

      <!-- Service Plans -->
      <section class="flex flex-col gap-space-lg">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
          <div>
            <span class="font-label-sm uppercase tracking-wider text-secondary">Nivel de Cobertura Modular</span>
            <h2 class="font-headline-md text-on-surface">Planes de Servicio y Mantenimiento</h2>
          </div>
          <div class="flex items-center gap-space-xs p-1 rounded-lg bg-surface-container-high">
            <button type="button" id="btn-billing-anual" class="px-space-md py-1.5 rounded-lg font-label-sm transition-all cursor-pointer ${
              isAnual ? 'bg-surface-container-lowest text-on-surface shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface'
            }">
              Facturación Anual (-15%)
            </button>
            <button type="button" id="btn-billing-evento" class="px-space-md py-1.5 rounded-lg font-label-sm transition-all cursor-pointer ${
              !isAnual ? 'bg-surface-container-lowest text-on-surface shadow-sm font-semibold' : 'text-on-surface-variant hover:text-on-surface'
            }">
              Facturación por Evento
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          <!-- Plan 1 -->
          <div class="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-lg shadow-sm transition-all hover:shadow-md">
            <div class="flex flex-col gap-space-md">
              <div class="flex items-center justify-between">
                <span class="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm">Flexibilidad Cero Compromiso</span>
                <span class="material-symbols-outlined text-secondary text-2xl">bolt</span>
              </div>
              <div>
                <h3 class="font-headline-sm text-on-surface">Bajo Demanda</h3>
                <p class="font-body-sm text-on-surface-variant mt-1">Intervención puntual para instalaciones individuales o proyectos en fase piloto.</p>
              </div>
              <div class="py-space-sm">
                <span class="font-display-lg text-on-surface">$2,980</span>
                <span class="font-label-md text-on-surface-variant"> MXN / incidente + repuestos</span>
              </div>
              <ul class="flex flex-col gap-space-sm font-body-sm text-on-surface-variant">
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span>Diagnóstico técnico in situ o remoto según viabilidad</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span>Cambio de servomotores y recalibración de cámara óptica</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span>Garantía de mano de obra de 90 días naturales</span></li>
                <li class="flex items-start gap-space-sm text-outline"><span class="material-symbols-outlined text-outline-variant text-base mt-0.5">cancel</span><span class="line-through">Monitoreo continuo de salud de sensores</span></li>
              </ul>
            </div>
            <div class="pt-space-lg">
              <button type="button" data-select-plan="Bajo Demanda" class="w-full py-2.5 rounded-lg bg-surface-container-high text-on-surface font-label-lg hover:bg-surface-container-highest transition-colors cursor-pointer">
                Solicitar Servicio Puntual
              </button>
            </div>
          </div>

          <!-- Plan 2 -->
          <div class="relative flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-lg shadow-md transition-all hover:shadow-xl ring-2 ring-primary">
            <span class="absolute -top-3 left-1/2 -translate-x-1/2 px-space-md py-0.5 rounded-full bg-primary text-on-primary font-label-sm uppercase tracking-wider shadow-sm whitespace-nowrap">
              Más Recomendado para Flotas
            </span>
            <div class="flex flex-col gap-space-md">
              <div class="flex items-center justify-between">
                <span class="px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm">Ciclo Bi-anual Integral</span>
                <span class="material-symbols-outlined text-primary text-2xl">verified_user</span>
              </div>
              <div>
                <h3 class="font-headline-sm text-on-surface">Preventivo Anual</h3>
                <p class="font-body-sm text-on-surface-variant mt-1">Garantiza precisión en la clasificación y vida útil óptima de los mecanismos.</p>
              </div>
              <div class="py-space-sm">
                <span class="font-display-lg text-primary">${preventivoPrice}</span>
                <span class="font-label-md text-on-surface-variant"> MXN / bin al mes (${isAnual ? 'facturado anualmente' : 'pago mensual'})</span>
              </div>
              <ul class="flex flex-col gap-space-sm font-body-sm text-on-surface">
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span><strong>2 revisiones integrales por año</strong> con reporte de degradación</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span>Limpieza ultrasónica de lentes y sensores infrarrojos</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span><strong>Actualización de modelos ML</strong> para detección de nuevos empaques y envases</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-primary text-base mt-0.5">check_circle</span><span>Reemplazo preventivo incluido de filtros HEPA, sellos y engranes</span></li>
              </ul>
            </div>
            <div class="pt-space-lg">
              <button type="button" data-select-plan="Preventivo Anual" class="w-full py-2.5 rounded-lg bg-primary text-on-primary font-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer">
                Contratar Plan Preventivo
              </button>
            </div>
          </div>

          <!-- Plan 3 -->
          <div class="flex flex-col justify-between rounded-xl bg-surface-container-lowest p-space-lg shadow-sm transition-all hover:shadow-md">
            <div class="flex flex-col gap-space-md">
              <div class="flex items-center justify-between">
                <span class="px-space-sm py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm">Máxima Disponibilidad</span>
                <span class="material-symbols-outlined text-secondary text-2xl">hub</span>
              </div>
              <div>
                <h3 class="font-headline-sm text-on-surface">Enterprise Care</h3>
                <p class="font-body-sm text-on-surface-variant mt-1">Diseñado para aeropuertos, centros corporativos y plantas de manufactura continua.</p>
              </div>
              <div class="py-space-sm">
                <span class="font-display-lg text-on-surface">${enterprisePrice}</span>
                <span class="font-label-md text-on-surface-variant"> MXN / bin al mes (SLA crítico)</span>
              </div>
              <ul class="flex flex-col gap-space-sm font-body-sm text-on-surface-variant">
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span><span><strong>Soporte 24/7 in situ</strong> con cuadrilla de emergencia</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span><span><strong>Recambio garantizado de piezas en menos de 24h</strong></span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span><span>Telemetría continua remota de vibración, temperatura y par motor</span></li>
                <li class="flex items-start gap-space-sm"><span class="material-symbols-outlined text-secondary text-base mt-0.5">check_circle</span><span>Reposición de equipo completo por daño catastrófico sin coste adicional</span></li>
              </ul>
            </div>
            <div class="pt-space-lg">
              <button type="button" data-select-plan="Enterprise Care" class="w-full py-2.5 rounded-lg bg-secondary text-on-secondary font-label-lg hover:opacity-95 transition-opacity cursor-pointer">
                Consultar Acuerdo Corporativo
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Fleet Status Overview -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center rounded-xl bg-surface-container-low p-space-lg">
        <div class="lg:col-span-4 flex flex-col gap-space-sm">
          <span class="font-label-sm text-secondary uppercase tracking-wider font-semibold">Salud Operativa Global</span>
          <h3 class="font-headline-md text-on-surface">Telemetría de la Flota &amp; Diagnóstico IA</h3>
          <p class="font-body-md text-on-surface-variant leading-relaxed">
            El sistema de machine learning integrado audita en tiempo real el ciclo de vida de cada actuador y transductor, sugiriendo mantenimientos antes de que ocurra una interrupción.
          </p>
          <div class="flex flex-wrap items-center gap-space-md pt-space-xs">
            <div class="flex items-center gap-2"><span class="h-3 w-3 rounded-full bg-primary"></span><span class="font-label-md text-on-surface">Salud Óptima (88%)</span></div>
            <div class="flex items-center gap-2"><span class="h-3 w-3 rounded-full bg-tertiary-container"></span><span class="font-label-md text-on-surface">Preventivo Próximo (10%)</span></div>
          </div>
        </div>

        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-space-md">
          <div class="p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col justify-between">
            <div class="flex items-center justify-between text-secondary"><span class="font-label-md">Visión Artificial</span><span class="material-symbols-outlined text-lg">photo_camera</span></div>
            <div class="my-space-sm"><div class="font-headline-md text-on-surface">99.4%</div><span class="font-label-sm text-on-surface-variant">Lentes sin aberración ni polvo</span></div>
            <div class="w-full bg-surface-container h-1.5 rounded-full overflow-hidden"><div class="bg-primary h-full w-[99%]"></div></div>
          </div>
          <div class="p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col justify-between">
            <div class="flex items-center justify-between text-secondary"><span class="font-label-md">Servomotores</span><span class="material-symbols-outlined text-lg">precision_manufacturing</span></div>
            <div class="my-space-sm"><div class="font-headline-md text-on-surface">1.2M</div><span class="font-label-sm text-on-surface-variant">Aperturas sin descalibración</span></div>
            <div class="w-full bg-surface-container h-1.5 rounded-full overflow-hidden"><div class="bg-primary h-full w-[94%]"></div></div>
          </div>
          <div class="p-space-md rounded-lg bg-surface-container-lowest shadow-sm flex flex-col justify-between">
            <div class="flex items-center justify-between text-tertiary"><span class="font-label-md">Tiempo de Respuesta</span><span class="material-symbols-outlined text-lg">timer</span></div>
            <div class="my-space-sm"><div class="font-headline-md text-on-surface">3.4 hrs</div><span class="font-label-sm text-on-surface-variant">Media de atención en sitio</span></div>
            <div class="w-full bg-surface-container h-1.5 rounded-full overflow-hidden"><div class="bg-tertiary-container h-full w-[78%]"></div></div>
          </div>
        </div>
      </section>

      <!-- Parts Catalog -->
      <section class="flex flex-col gap-space-lg" id="catalogo-repuestos">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm">
          <div>
            <span class="font-label-sm uppercase tracking-wider text-secondary">Transparencia Radical en Precios</span>
            <h3 class="font-headline-md text-on-surface">Catálogo de Repuestos &amp; Piezas Originales</h3>
          </div>
          <p class="font-body-sm text-on-surface-variant max-w-md">
            Precios públicos sin sobrecostos ocultos. Componentes con trazabilidad serializada y certificación de eficiencia energética para Smart Bin IA.
          </p>
        </div>

        ${
          cartCount > 0
            ? `
          <div class="p-space-md rounded-xl bg-primary-fixed text-on-primary-fixed flex flex-wrap items-center justify-between gap-space-md shadow-sm">
            <div class="flex items-center gap-space-sm">
              <span class="material-symbols-outlined text-2xl">shopping_bag</span>
              <div>
                <p class="font-title-md font-semibold">Orden de Refacciones: ${cartCount} ${cartCount === 1 ? 'pieza' : 'piezas'} seleccionadas</p>
                <p class="font-body-sm">Total estimado: <strong class="tabular-nums">${formatMXN(cartTotal)}</strong> (+ IVA)</p>
              </div>
            </div>
            <div class="flex items-center gap-space-sm">
              <button type="button" id="btn-clear-parts-cart" class="px-3 py-1.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md cursor-pointer">Vaciar</button>
              <button type="button" id="btn-confirm-parts-order" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Solicitar Despacho</button>
            </div>
          </div>
        `
            : ''
        }

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
          ${SPARE_PARTS_CATALOG.map(
            (part) => `
            <div class="flex flex-col rounded-xl bg-surface-container-lowest overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div class="h-44 w-full relative overflow-hidden bg-surface-container">
                <img alt="${escapeHtml(part.name)}" class="h-full w-full object-cover" referrerpolicy="no-referrer" src="${part.image}" />
                <span class="absolute top-space-sm right-space-sm px-space-xs py-0.5 rounded ${part.badgeClass} font-label-sm">${escapeHtml(
              part.badgeText
            )}</span>
              </div>
              <div class="p-space-md flex flex-col justify-between flex-1 gap-space-sm">
                <div>
                  <span class="font-label-sm text-secondary font-semibold">SKU: ${escapeHtml(part.sku)}</span>
                  <h4 class="font-title-md text-on-surface mt-0.5">${escapeHtml(part.name)}</h4>
                  <p class="font-body-sm text-on-surface-variant mt-1">${escapeHtml(part.longDesc)}</p>
                </div>
                <div class="pt-space-sm flex items-center justify-between bg-surface-container-low p-space-sm rounded-lg">
                  <div class="flex flex-col">
                    <span class="font-label-sm text-on-surface-variant">Precio unitario</span>
                    <span class="font-headline-sm text-on-surface tabular-nums">${formatMXN(part.price)}</span>
                  </div>
                  <button
                    type="button"
                    data-add-part="${part.id}"
                    aria-label="Añadir ${escapeHtml(part.name)} a la orden de servicio"
                    class="h-9 w-9 rounded-lg bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span class="material-symbols-outlined text-lg">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- Guided Repair Form -->
      <section class="rounded-xl bg-surface-container-lowest p-space-xl shadow-sm" id="solicitud-reparacion">
        <div class="flex flex-col lg:flex-row gap-space-xl">
          <div class="lg:w-1/3 flex flex-col gap-space-md">
            <span class="font-label-sm uppercase tracking-wider text-secondary font-semibold">Atención Técnica Inmediata</span>
            <h3 class="font-headline-lg text-on-surface tracking-tight">Solicitud Guiada de Reparación</h3>
            <p class="font-body-md text-on-surface-variant leading-relaxed">
              Diseñado bajo estándares de accesibilidad universal WCAG AAA. Si te encuentras en planta o en piso de operaciones, puedes utilizar el dictado por voz o activar el modo de asistencia técnica asistida.
            </p>

            <div class="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-sm">
              <div class="flex items-center gap-space-xs text-on-surface">
                <span class="material-symbols-outlined text-secondary">accessibility_new</span>
                <span class="font-title-md">Asistente Inclusivo Activo</span>
              </div>
              <p class="font-body-sm text-on-surface-variant">
                Compatible con lectores NVDA/VoiceOver y teclado numérico unidireccional. Puedes solicitar apoyo en vivo con un clic.
              </p>
              <div class="flex flex-wrap items-center gap-space-sm pt-space-xs">
                <button type="button" id="btn-toggle-large-text-inline" class="px-space-sm py-1 rounded bg-surface-container-highest text-on-surface font-label-sm hover:bg-secondary-fixed transition-colors cursor-pointer">
                  Texto +20%
                </button>
                <button type="button" id="btn-call-human" class="px-space-sm py-1 rounded bg-secondary text-on-secondary font-label-sm hover:opacity-95 transition-opacity cursor-pointer">
                  Llamada con Especialista
                </button>
              </div>
            </div>

            <div class="p-space-md rounded-lg bg-primary-fixed/20 flex items-center gap-space-sm">
              <span class="material-symbols-outlined text-primary text-2xl">security</span>
              <div class="flex flex-col">
                <span class="font-label-md text-on-surface font-semibold">Trazabilidad Criptográfica</span>
                <span class="font-body-sm text-on-surface-variant">Registro inviolable del estado del hardware en cada intervención.</span>
              </div>
            </div>
          </div>

          <form id="form-reparacion" class="lg:w-2/3 flex flex-col gap-space-md">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div class="flex flex-col gap-space-xs">
                <label class="font-label-lg text-on-surface flex items-center justify-between" for="cliente-id">
                  <span>Identificación del Cliente o Empresa</span>
                  <span class="font-label-sm text-secondary">*Requerido</span>
                </label>
                <div class="relative flex items-center">
                  <span class="material-symbols-outlined absolute left-space-md text-outline pointer-events-none text-xl">business</span>
                  <input id="cliente-id" type="text" required placeholder="Ej: compras@angeles-metro.mx o RFC" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary focus:outline-none" />
                </div>
              </div>

              <div class="flex flex-col gap-space-xs">
                <label class="font-label-lg text-on-surface flex items-center justify-between" for="bin-serial">
                  <span>ID o Número Serial Smart Bin IA</span>
                  <span class="font-label-sm text-secondary">*Requerido</span>
                </label>
                <div class="relative flex items-center">
                  <span class="material-symbols-outlined absolute left-space-md text-outline pointer-events-none text-xl">qr_code_scanner</span>
                  <input id="bin-serial" type="text" required placeholder="Ej: SB-IA-2024-9841" class="w-full h-11 pl-11 pr-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary focus:outline-none" />
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-space-xs">
              <span class="font-label-lg text-on-surface">Tipo de Anomalía o Falla Detectada</span>
              <div role="radiogroup" aria-label="Categoría de falla de hardware" class="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                <label class="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container">
                  <input checked class="accent-primary h-4 w-4" name="falla-cat" type="radio" value="vision" />
                  <div class="flex flex-col">
                    <span class="font-label-md">Visión / Cámara AI</span>
                    <span class="font-label-sm opacity-80">Clasificación errónea u oscurecida</span>
                  </div>
                </label>
                <label class="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container">
                  <input class="accent-primary h-4 w-4" name="falla-cat" type="radio" value="mecanica" />
                  <div class="flex flex-col">
                    <span class="font-label-md">Mecánica / Compuerta</span>
                    <span class="font-label-sm opacity-80">Atasco, ruido o servomotor bloqueado</span>
                  </div>
                </label>
                <label class="flex items-center gap-space-sm p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors has-[:checked]:bg-primary-container has-[:checked]:text-on-primary-container">
                  <input class="accent-primary h-4 w-4" name="falla-cat" type="radio" value="energia" />
                  <div class="flex flex-col">
                    <span class="font-label-md">Energía &amp; Sensores</span>
                    <span class="font-label-sm opacity-80">Batería baja o sensor volumétrico</span>
                  </div>
                </label>
              </div>
            </div>

            <div class="flex flex-col gap-space-xs">
              <div class="flex items-center justify-between">
                <label class="font-label-lg text-on-surface" for="descripcion-falla">Descripción de lo Ocurrido &amp; Comportamiento Anómalo</label>
                <button type="button" id="btn-voice-input" class="inline-flex items-center gap-1 text-secondary hover:text-on-surface font-label-sm cursor-pointer">
                  <span class="material-symbols-outlined text-base">mic</span>
                  <span id="voice-label">Dictar por Voz</span>
                </button>
              </div>
              <textarea id="descripcion-falla" rows="3" required placeholder="Describe brevemente el síntoma. Ej: La compuerta superior tarda en responder tras el escaneo de botellas PET." class="w-full p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary focus:outline-none"></textarea>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div class="flex flex-col gap-space-xs">
                <label class="font-label-lg text-on-surface" for="select-urgencia">Nivel de Impacto Operativo</label>
                <select id="select-urgencia" class="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:ring-2 focus:ring-secondary focus:outline-none">
                  <option value="normal">Normal: Equipo operativo con advertencia menor</option>
                  <option value="alto">Alto: Bloqueo de clasificación en zona de alto tránsito</option>
                  <option value="critico">Crítico (SLA 4h): Equipo totalmente inoperativo en línea crítica</option>
                </select>
              </div>
              <div class="flex flex-col gap-space-xs">
                <label class="font-label-lg text-on-surface" for="contacto-planta">Teléfono de Enlace en Planta</label>
                <input id="contacto-planta" type="tel" placeholder="+52 55 0000 0000 (Opcional para técnico)" class="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md focus:ring-2 focus:ring-secondary focus:outline-none" />
              </div>
            </div>

            ${
              appState.lastRepairTicket
                ? `
              <div class="p-space-md rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-between">
                <div class="flex items-center gap-space-sm">
                  <span class="material-symbols-outlined text-2xl">task_alt</span>
                  <div>
                    <p class="font-title-md font-semibold">Incidencia #${escapeHtml(appState.lastRepairTicket)} Registrada con Éxito</p>
                    <p class="font-body-sm">Un especialista técnico ha validado la telemetría del Smart Bin. Tiempo estimado de contacto: 18 minutos.</p>
                  </div>
                </div>
                <button type="button" id="btn-dismiss-ticket" class="p-1 rounded hover:bg-primary/20 cursor-pointer">
                  <span class="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
            `
                : ''
            }

            <div class="flex items-center justify-end gap-space-md pt-space-xs">
              <button type="reset" class="px-space-md py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface font-label-lg cursor-pointer">Limpiar Formulario</button>
              <button type="submit" class="inline-flex items-center gap-space-sm px-space-xl py-3 rounded-lg bg-primary text-on-primary font-label-lg shadow-sm hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-pointer">
                <span class="material-symbols-outlined text-lg">send</span>
                Enviar Solicitud al Centro de Mantenimiento
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  `;

  document.getElementById('btn-billing-anual')?.addEventListener('click', () => {
    appState.maintBilling = 'anual';
    renderMaintenanceView(container);
  });
  document.getElementById('btn-billing-evento')?.addEventListener('click', () => {
    appState.maintBilling = 'evento';
    renderMaintenanceView(container);
  });

  container.querySelectorAll('button[data-select-plan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-select-plan');
      showToast('Plan Seleccionado', `Se preparó la solicitud para el plan ${planName}.`, 'primary');
    });
  });

  container.querySelectorAll('button[data-add-part]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-part');
      const part = SPARE_PARTS_CATALOG.find((p) => p.id === id);
      if (!part) return;
      const existing = appState.partsCart.find((i) => i.id === id);
      if (existing) existing.qty += 1;
      else appState.partsCart.push({ id: part.id, name: part.name, price: part.price, qty: 1 });
      showToast('Refacción Añadida', `${part.name} agregada a la orden.`, 'primary');
      renderMaintenanceView(container);
    });
  });

  document.getElementById('btn-clear-parts-cart')?.addEventListener('click', () => {
    appState.partsCart = [];
    renderMaintenanceView(container);
  });

  document.getElementById('btn-confirm-parts-order')?.addEventListener('click', () => {
    const folio = 'REF-' + Math.floor(1000 + Math.random() * 9000);
    appState.partsCart = [];
    showToast('Despacho de Refacciones Confirmado', `Folio ${folio} asignado al almacén central.`, 'primary');
    renderMaintenanceView(container);
  });

  document.getElementById('btn-toggle-large-text-inline')?.addEventListener('click', toggleLargeText);

  document.getElementById('btn-call-human')?.addEventListener('click', () => {
    openModal(
      'Línea Directa con Especialista de Planta',
      `<p>Un ingeniero mecatrónico certificado atenderá su llamada en menos de 90 segundos para diagnóstico asistido.</p>
       <div class="mt-3 p-3 rounded-lg bg-surface-container-low font-mono text-on-surface">+52 (55) 8000-3267 · Ext. Soporte 24/7</div>`,
      `<button type="button" id="close-call-modal" class="px-4 py-2 rounded-lg bg-primary text-on-primary font-label-lg cursor-pointer">Entendido</button>`
    );
    document.getElementById('close-call-modal').addEventListener('click', closeModal);
  });

  const voiceBtn = document.getElementById('btn-voice-input');
  const voiceLabel = document.getElementById('voice-label');
  const descInput = document.getElementById('descripcion-falla');
  if (voiceBtn && voiceLabel && descInput) {
    voiceBtn.addEventListener('click', () => {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        descInput.value = 'Dictado simulado: Compuerta B presenta retardo de apertura tras escaneo de envase PET.';
        showToast('Dictado Asistido Insertado', 'El navegador no soporta micrófono nativo; se insertó plantilla editable.', 'secondary');
        return;
      }
      try {
        const rec = new SpeechRec();
        rec.lang = 'es-MX';
        rec.interimResults = false;
        voiceLabel.textContent = 'Escuchando...';
        rec.onresult = (ev) => {
          const transcript = ev.results?.[0]?.[0]?.transcript || '';
          descInput.value = (descInput.value ? descInput.value + ' ' : '') + transcript;
          voiceLabel.textContent = 'Dictar por Voz';
        };
        rec.onerror = () => {
          voiceLabel.textContent = 'Dictar por Voz';
        };
        rec.onend = () => {
          voiceLabel.textContent = 'Dictar por Voz';
        };
        rec.start();
      } catch {
        voiceLabel.textContent = 'Dictar por Voz';
      }
    });
  }

  document.getElementById('btn-dismiss-ticket')?.addEventListener('click', () => {
    appState.lastRepairTicket = null;
    renderMaintenanceView(container);
  });

  document.getElementById('form-reparacion')?.addEventListener('submit', (e) => {
    e.preventDefault();
    appState.lastRepairTicket = 'TK-' + Math.floor(1000 + Math.random() * 9000);
    showToast('Incidencia Registrada', `Ticket #${appState.lastRepairTicket} asignado al equipo técnico.`, 'primary');
    renderMaintenanceView(container);
  });
}

// ============================================================================
// 12. ENRUTADOR PRINCIPAL & BOOTSTRAP
// ============================================================================

function renderApp() {
  renderSidebar();
  const main = document.getElementById('app-main');
  if (!main) return;

  switch (appState.route) {
    case 'dashboard':
      renderDashboardView(main);
      break;
    case 'crm-ventas':
      renderCrmErpView(main);
      break;
    case 'catalogo-smart-bin-ia':
      renderCatalogView(main);
      break;
    case 'servicios-de-mantenimiento':
      renderMaintenanceView(main);
      break;
    case 'gestion-de-pedidos-checkout':
      renderCheckoutView(main);
      break;
    case 'bi-metricas-de-reciclaje':
      renderBiMetricsView(main);
      break;
    default:
      renderDashboardView(main);
  }
}

function initApp() {
  applyAccessibilityClasses();
  renderNotificationsPopover();
  renderProfilePopover();
  renderApp();

  document.getElementById('btn-high-contrast')?.addEventListener('click', toggleHighContrast);
  document.getElementById('btn-large-text')?.addEventListener('click', toggleLargeText);
  document.getElementById('btn-screen-reader')?.addEventListener('click', toggleScreenReader);
  document.getElementById('brand-home-btn')?.addEventListener('click', () => navigateTo('dashboard'));

  document.getElementById('mobile-menu-btn')?.addEventListener('click', openMobileSidebar);
  document.getElementById('mobile-close-btn')?.addEventListener('click', closeMobileSidebar);
  document.getElementById('mobile-backdrop')?.addEventListener('click', closeMobileSidebar);

  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleGlobalSearch(e.target.value));
    searchInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) handleGlobalSearch(e.target.value);
    });
  }

  const notifBtn = document.getElementById('btn-notifications');
  const notifPop = document.getElementById('notifications-popover');
  const profBtn = document.getElementById('btn-profile-menu');
  const profPop = document.getElementById('profile-popover');

  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    profPop?.classList.add('hidden');
    const isHidden = notifPop?.classList.toggle('hidden');
    notifBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  profBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifPop?.classList.add('hidden');
    renderProfilePopover();
    const isHidden = profPop?.classList.toggle('hidden');
    profBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!document.getElementById('notifications-wrapper')?.contains(target)) {
      notifPop?.classList.add('hidden');
      notifBtn?.setAttribute('aria-expanded', 'false');
    }
    if (!document.getElementById('profile-wrapper')?.contains(target)) {
      profPop?.classList.add('hidden');
      profBtn?.setAttribute('aria-expanded', 'false');
    }
    if (!document.getElementById('global-search-wrapper')?.contains(target)) {
      document.getElementById('global-search-results')?.classList.add('hidden');
    }
    if (!document.getElementById('state-multiselect-wrapper')?.contains(target)) {
      document.getElementById('state-multiselect-panel')?.classList.add('hidden');
      document.getElementById('state-multiselect-btn')?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      notifPop?.classList.add('hidden');
      profPop?.classList.add('hidden');
      document.getElementById('global-search-results')?.classList.add('hidden');
      document.getElementById('state-multiselect-panel')?.classList.add('hidden');
      document.getElementById('state-multiselect-btn')?.setAttribute('aria-expanded', 'false');
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
