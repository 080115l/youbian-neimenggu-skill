/**
 * 游遍中国·内蒙古篇 地图导航链接生成与坐标校验
 * 坐标系：高德/腾讯 GCJ-02；百度 BD-09（coord_type=bd09ll）。
 * 导出：NeimengguMapLinks（UMD：浏览器全局 + module.exports）。
 */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.NeimengguMapLinks = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 省界多边形数据源：阿里云 DataV 公开行政区划 GeoJSON（150000 内蒙古自治区），公开下载后按经度均匀抽稀。
  // 共 240 点，坐标系 GCJ-02 近似；仅用于境内外粗复核，非测绘精确边界。
  // 矩形外接框（PROV_BBOX）仅作粗筛；最终是否在内蒙古境内由下方省界多边形逐环复核。
  const PROV_BBOX = {"minLng":97.629432,"maxLng":126.057087,"minLat":37.46934,"maxLat":53.322816};

  function inBBox(lng, lat) {
    return (
      lng >= PROV_BBOX.minLng && lng <= PROV_BBOX.maxLng &&
      lat >= PROV_BBOX.minLat && lat <= PROV_BBOX.maxLat
    );
  }

  // 内蒙古省界多边形（GCJ-02 近似，抽稀自公开 GeoJSON；顺时针外环，点在多边形内复核，非测绘精确边界）。
  const PROV_POLY = [[112.31019,40.256389],[112.042547,39.886215],[111.842537,39.620146],[111.426622,39.503429],[111.097993,39.401915],[111.136723,39.58697],[110.732947,39.308405],[110.430042,39.379257],[110.136676,39.391826],[109.902849,39.271888],[109.725384,39.018406],[109.40167,38.716313],[109.175936,38.518745],[108.947313,38.170612],[108.974193,37.931814],[108.798173,37.933621],[108.422432,37.648909],[107.993221,37.735362],[107.560541,37.893686],[107.242318,38.110625],[106.755879,38.181235],[106.662522,38.601489],[106.881318,39.090262],[106.680731,39.355884],[106.295452,39.167906],[106.018849,38.951108],[105.852946,38.641573],[105.865952,38.297269],[105.799764,37.940124],[105.467378,37.694957],[104.806075,37.539657],[104.082919,37.46934],[103.385487,37.946988],[103.859787,38.644435],[104.177432,39.1521],[103.595324,39.386692],[102.583426,39.18069],[101.8305,39.093462],[101.777029,38.660533],[101.341459,38.822209],[100.969187,38.947011],[100.84288,39.200217],[100.326382,39.509084],[99.822022,39.860024],[99.75121,40.006848],[100.169727,40.541402],[99.565941,40.846695],[98.791049,40.705337],[98.628035,40.677897],[97.629432,41.440546],[97.831754,42.706068],[100.325515,42.690077],[102.070395,42.232166],[103.418437,41.882358],[105.009553,41.583242],[106.013069,42.032074],[107.466317,42.458836],[108.23803,42.460357],[109.02564,42.458498],[110.108351,42.642751],[110.68728,43.036417],[111.183546,43.396127],[111.891673,43.674084],[111.663049,44.061137],[111.4272,44.39431],[111.692241,44.86018],[112.438808,45.071497],[113.129015,44.79699],[113.907376,44.915191],[114.459714,45.213341],[115.16784,45.396342],[116.035512,45.685099],[116.288703,45.838976],[116.585249,46.292361],[117.371991,46.360214],[117.630096,46.591605],[117.914503,46.607972],[118.316545,46.739513],[118.788244,46.717533],[119.123231,46.642892],[119.491746,46.62921],[119.813437,46.66836],[119.859682,46.917062],[119.565159,47.249727],[119.365728,47.477472],[118.424354,48.01481],[117.886756,48.025228],[116.791328,47.897621],[115.580577,47.921725],[116.350845,49.317592],[117.809585,49.521268],[118.154688,49.66024],[118.402387,49.811381],[118.617715,49.927856],[119.092016,49.985915],[119.334224,50.162899],[119.237109,50.346539],[119.206761,50.410368],[119.282487,50.60483],[119.498971,50.827726],[119.722681,51.076192],[119.827889,51.263749],[119.922113,51.396557],[120.06605,51.639135],[120.363463,51.789984],[120.660876,51.929457],[120.785738,52.165542],[120.649315,52.363752],[120.629372,52.570265],[120.185998,52.579312],[120.141198,52.812927],[120.408263,52.956387],[120.686889,53.142396],[120.954821,53.298594],[121.329405,53.322816],[121.678844,53.241337],[121.814978,53.069108],[121.591268,52.824693],[121.232002,52.577642],[121.518721,52.456663],[121.714106,52.318133],[122.040422,52.413096],[122.416451,52.37424],[122.710685,52.256206],[122.629178,52.136592],[122.729472,51.919287],[122.816181,51.655195],[122.900289,51.445261],[123.15377,51.300853],[123.582403,51.306867],[123.926061,51.30071],[124.271453,51.308299],[124.55586,51.375402],[124.885066,51.408131],[125.072936,51.553482],[125.316011,51.609986],[125.625853,51.379262],[125.851875,51.212555],[126.057087,51.045242],[125.996391,50.871542],[125.831932,50.784882],[125.787421,50.678037],[125.632211,50.443928],[125.522669,50.367143],[125.33422,50.164953],[125.337689,50.059639],[125.231614,49.957631],[125.222943,49.798964],[125.127274,49.65505],[125.228435,49.486909],[125.227568,49.248864],[124.982759,49.16252],[124.765407,48.981262],[124.613955,48.751193],[124.555571,48.467851],[124.55875,48.268215],[124.416258,48.087995],[124.365099,48.284678],[124.31423,48.50383],[123.705241,48.152061],[123.161863,47.782014],[122.505762,47.400477],[122.600275,47.151688],[122.778318,47.002883],[122.996537,46.76164],[123.308979,46.86212],[123.301754,46.999759],[123.514192,46.826088],[123.629226,46.81355],[123.22834,46.5883],[123.011566,46.434928],[123.112438,46.13006],[122.792481,45.766165],[122.505762,45.786293],[122.262687,45.794917],[121.845037,46.023448],[121.690116,45.76281],[121.934058,45.710535],[122.023369,45.49019],[122.192741,45.180738],[122.079152,44.914217],[122.152566,44.743819],[122.228003,44.480168],[122.512988,44.250276],[123.124,44.457939],[123.32372,44.179851],[123.428349,43.92734],[123.537314,43.649727],[123.304644,43.550706],[123.519683,43.402451],[123.646279,43.213282],[123.321986,43.000748],[123.058389,42.769152],[122.625132,42.773187],[122.46154,42.758054],[122.19621,42.690918],[121.921341,42.60618],[121.637802,42.480462],[121.218706,42.371921],[120.883719,42.242679],[120.466647,42.105356],[120.300455,41.888156],[120.050443,41.776033],[119.869798,42.083431],[119.642331,42.240644],[119.337114,42.294205],[119.374399,42.021015],[119.299829,41.711434],[119.403302,41.47522],[119.197801,41.282907],[118.770035,41.353092],[118.349206,41.342775],[118.209893,41.610648],[118.246889,41.773983],[118.296891,42.048404],[118.088789,42.11708],[118.024335,42.38478],[117.539918,42.605506],[117.413034,42.47117],[116.993072,42.425708],[116.85029,42.156314],[116.652304,41.943888],[116.386684,41.952406],[116.123088,41.861721],[115.916431,41.945081],[115.51988,41.767833],[115.310911,41.592664],[115.055985,41.602256],[114.922453,41.825207],[114.807129,42.149522],[114.466073,42.038028],[114.237449,41.69861],[114.032237,41.529597],[113.951308,41.282907],[113.877894,41.115568],[114.055359,40.867829],[114.041775,40.608728],[113.794942,40.5179],[113.11543,40.381078],[112.509043,40.270372]];

  function pointInPolygon(lng, lat, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      const onEdge = (lng === xi && lat === yi) || (lng === xj && lat === yj);
      if (onEdge) return true;
      const intersect = ((yi > lat) !== (yj > lat)) &&
        (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  /** 校验坐标是否为有效数字、非 0,0 且落在内蒙古范围（bbox 粗筛 + 多边形复核）；点位名称必须非空 */
  function validatePoint(p) {
    if (!p || typeof p !== 'object') return false;
    const lng = Number(p.lng);
    const lat = Number(p.lat);
    if (!Number.isFinite(lng) || !Number.isFinite(lat)) return false;
    if (lng === 0 || lat === 0) return false;
    if (typeof p.name !== 'string' || !p.name.trim()) return false;
    if (!inBBox(lng, lat)) return false;
    return pointInPolygon(lng, lat, PROV_POLY);
  }

  function checkPoint(p) {
    if (!validatePoint(p)) {
      throw new Error('点位名称缺失，或坐标缺失、非数字、为 0,0 或超出内蒙古范围，请核对点位');
    }
    return true;
  }

  /** GCJ-02 转 BD-09 */
  function gcj02ToBd09(lng, lat) {
    const x = lng;
    const y = lat;
    const z = Math.sqrt(x * x + y * y) + 0.00002 * Math.sin(y * Math.PI * 3000 / 180);
    const theta = Math.atan2(y, x) + 0.000003 * Math.cos(x * Math.PI * 3000 / 180);
    const bdLng = z * Math.cos(theta) + 0.0065;
    const bdLat = z * Math.sin(theta) + 0.006;
    return { lng: bdLng, lat: bdLat };
  }

  /** BD-09 转 GCJ-02 */
  function bd09ToGcj02(bdLng, bdLat) {
    const x = bdLng - 0.0065;
    const y = bdLat - 0.006;
    const z = Math.sqrt(x * x + y * y) - 0.00002 * Math.sin(y * Math.PI * 3000 / 180);
    const theta = Math.atan2(y, x) - 0.000003 * Math.cos(x * Math.PI * 3000 / 180);
    const gcjLng = z * Math.cos(theta);
    const gcjLat = z * Math.sin(theta);
    return { lng: gcjLng, lat: gcjLat };
  }

  const enc = encodeURIComponent;

  /** 单点定位链接（高德/百度/腾讯） */
  function pointLink(point, platform) {
    checkPoint(point);
    const name = enc(point.name);
    const city = enc(point.city || '内蒙古');
    if (platform === 'amap') {
      return `https://uri.amap.com/marker?position=${point.lng},${point.lat}&name=${name}&city=${city}&src=youbian-neimenggu&callnative=1`;
    }
    if (platform === 'baidu') {
      const bd = gcj02ToBd09(point.lng, point.lat);
      return `https://api.map.baidu.com/marker?location=${bd.lat},${bd.lng}&title=${name}&content=${name}&output=html&coord_type=bd09ll&region=${city}`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/marker?marker=coord:${point.lat},${point.lng};title=${name}&referer=youbian-neimenggu`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 点到点路线链接 */
  function routeLink(from, to, platform) {
    checkPoint(from);
    checkPoint(to);
    const fromName = enc(from.name);
    const toName = enc(to.name);
    const city = enc(from.city || to.city || '内蒙古');
    if (platform === 'amap') {
      return `https://uri.amap.com/navigation?from=${from.lng},${from.lat},${fromName}&to=${to.lng},${to.lat},${toName}&mode=car&policy=1&src=youbian-neimenggu&callnative=1`;
    }
    if (platform === 'baidu') {
      const f = gcj02ToBd09(from.lng, from.lat);
      const t = gcj02ToBd09(to.lng, to.lat);
      return `https://api.map.baidu.com/direction?origin=${f.lat},${f.lng}&destination=${t.lat},${t.lng}&mode=driving&region=${city}&output=html&coord_type=bd09ll&src=youbian-neimenggu`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=${fromName}&fromcoord=${from.lat},${from.lng}&to=${toName}&tocoord=${to.lat},${to.lng}&referer=youbian-neimenggu&policy=1`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 多点串联路线（途经点） */
  function multiStopLink(points, platform) {
    if (!Array.isArray(points) || points.length < 2) {
      throw new Error('多点串联至少需要 2 个点位');
    }
    points.forEach(checkPoint);
    const from = points[0];
    const to = points[points.length - 1];
    const via = points.slice(1, -1);
    if (platform === 'amap') {
      const viaStr = via.map(p => `${p.lng},${p.lat},${enc(p.name)}`).join(';');
      return `https://uri.amap.com/navigation?from=${from.lng},${from.lat},${enc(from.name)}&to=${to.lng},${to.lat},${enc(to.name)}&via=${viaStr}&mode=car&policy=1&src=youbian-neimenggu&callnative=1`;
    }
    if (platform === 'baidu') {
      const f = gcj02ToBd09(from.lng, from.lat);
      const t = gcj02ToBd09(to.lng, to.lat);
      const v = via.map(p => { const b = gcj02ToBd09(p.lng, p.lat); return `${b.lat},${b.lng}`; }).join('|');
      return `https://api.map.baidu.com/direction?origin=${f.lat},${f.lng}&destination=${t.lat},${t.lng}&waypoints=${v}&mode=driving&region=${enc('内蒙古')}&output=html&coord_type=bd09ll&src=youbian-neimenggu`;
    }
    if (platform === 'qq') {
      const v = via.map(p => `${p.lat},${p.lng}`).join(';');
      return `https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=${enc(from.name)}&fromcoord=${from.lat},${from.lng}&to=${enc(to.name)}&tocoord=${to.lat},${to.lng}&via=${v}&referer=youbian-neimenggu`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /**
   * 关键词搜索链接（美食/购物/摄影点位无坐标时使用）
   * @param {string} keyword 搜索关键词
   * @param {string} platform amap / baidu / qq
   * @param {string} [city] 城市/地区名，默认「内蒙古」
   */
  function searchLink(keyword, platform, city) {
    if (!keyword || typeof keyword !== 'string' || !keyword.trim()) throw new Error('keyword 不能为空');
    const kw = enc(keyword);
    const region = enc(city || '内蒙古');
    if (platform === 'amap') {
      return `https://uri.amap.com/search?keyword=${kw}&city=${region}&src=youbian-neimenggu&callnative=1`;
    }
    if (platform === 'baidu') {
      return `https://map.baidu.com/search/${kw}/?region=${region}&output=html`;
    }
    if (platform === 'qq') {
      return `https://apis.map.qq.com/uri/v1/search?keyword=${kw}&region=${region}&referer=youbian-neimenggu`;
    }
    throw new Error('platform 仅支持 amap / baidu / qq');
  }

  /** 按地名归属选择地图 region（本篇统一「内蒙古」） */
  function regionOf(/* name */) {
    return '内蒙古';
  }

  /** 一次性返回三平台单点链接 */
  function buildAll(point) {
    return {
      amap: pointLink(point, 'amap'),
      baidu: pointLink(point, 'baidu'),
      qq: pointLink(point, 'qq'),
      order: ['amap', 'baidu', 'qq']
    };
  }

  return {
    GCJ_BBOX: PROV_BBOX,
    checkPoint,
    validatePoint,
    gcj02ToBd09,
    bd09ToGcj02,
    pointLink,
    routeLink,
    multiStopLink,
    searchLink,
    regionOf,
    buildAll
  };
});
