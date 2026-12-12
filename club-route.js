(function () {
  var PROFILES = { auto: "auto", pd: "pedestrian" };

  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  function decodePolyline(str, precision) {
    var factor = Math.pow(10, precision);
    var coords = [];
    var index = 0;
    var lat = 0;
    var lng = 0;
    while (index < str.length) {
      var byte;
      var shift = 0;
      var result = 0;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      var deltaLat = result & 1 ? ~(result >> 1) : result >> 1;
      lat += deltaLat;
      shift = 0;
      result = 0;
      do {
        byte = str.charCodeAt(index++) - 63;
        result |= (byte & 0x1f) << shift;
        shift += 5;
      } while (byte >= 0x20);
      var deltaLng = result & 1 ? ~(result >> 1) : result >> 1;
      lng += deltaLng;
      coords.push([lat / factor, lng / factor]);
    }
    return coords;
  }

  function usable(points) {
    return points.length && points[0][0] > 40 && points[0][0] < 70 && points[0][1] > 30 && points[0][1] < 50;
  }

  function decodeShape(str) {
    var precise = decodePolyline(str, 6);
    if (usable(precise)) return precise;
    var fallback = decodePolyline(str, 5);
    return usable(fallback) ? fallback : precise;
  }

  function haversine(a, b) {
    var earth = 6371000;
    var dLat = (b[0] - a[0]) * Math.PI / 180;
    var dLon = (b[1] - a[1]) * Math.PI / 180;
    var lat1 = a[0] * Math.PI / 180;
    var lat2 = b[0] * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2)
      + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * earth * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function pathMeters(points) {
    var meters = 0;
    for (var i = 1; i < points.length; i++) meters += haversine(points[i - 1], points[i]);
    return meters;
  }

  function formatStats(seconds, meters) {
    var mins = Math.max(1, Math.round(seconds / 60));
    var time = mins + " мин";
    if (mins >= 60) {
      var hours = Math.floor(mins / 60);
      var rest = mins % 60;
      time = rest ? hours + " ч " + rest + " мин" : hours + " ч";
    }
    var dist = meters < 1000
      ? Math.round(meters) + " м"
      : (meters >= 10000
        ? String(Math.round(meters / 1000))
        : String(Math.round(meters / 100) / 10).replace(".", ",")) + " км";
    return "≈ " + time + " · " + dist;
  }

  function yandexWidget(origin, dest, rtt) {
    var lon = ((origin.lon + dest.lon) / 2).toFixed(6);
    var lat = ((origin.lat + dest.lat) / 2).toFixed(6);
    return "https://yandex.ru/map-widget/v1/?ll=" + lon + "%2C" + lat
      + "&z=13&mode=routes&rtext="
      + origin.lat + "%2C" + origin.lon + "~" + dest.lat + "%2C" + dest.lon
      + "&rtt=" + rtt;
  }

  function yandexLink(place, origin, dest, rtt) {
    var joiner = place.indexOf("?") === -1 ? "?" : "&";
    return place + joiner + "mode=routes&z=14&rtext="
      + origin.lat + "%2C" + origin.lon + "~" + dest.lat + "%2C" + dest.lon
      + "&rtt=" + rtt;
  }

  onReady(function () {
    document.querySelectorAll('a[href="#way"]').forEach(function (link) {
      link.addEventListener("click", function (event) {
        var target = document.getElementById("way");
        if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (window.history && history.pushState) history.pushState(null, "", "#way");
      });
    });

    document.querySelectorAll("[data-route]").forEach(initRoute);
  });

  function initRoute(root) {
    var canvas = root.querySelector("[data-route-map]");
    var fallback = root.querySelector("[data-route-fallback]");
    var stats = root.querySelector("[data-route-stats]");
    var fromEl = root.querySelector("[data-route-from]");
    var openLink = root.querySelector("[data-route-open]");
    var buttons = root.querySelectorAll("[data-rtt]");
    var geoBtn = root.querySelector("[data-route-geo]");
    if (!canvas || !buttons.length) return;

    var dest = {
      lat: parseFloat(root.getAttribute("data-lat")),
      lon: parseFloat(root.getAttribute("data-lon"))
    };
    var preset = {
      lat: parseFloat(root.getAttribute("data-from-lat")),
      lon: parseFloat(root.getAttribute("data-from-lon")),
      label: root.getAttribute("data-from-label") || ""
    };
    var origin = { lat: preset.lat, lon: preset.lon };
    var place = root.getAttribute("data-place") || "https://yandex.ru/maps/";
    var mode = "auto";
    var ticket = 0;
    var map;
    var track;
    var line;
    var startMark;
    var endMark;

    function setStats(text) {
      if (stats) stats.textContent = text;
    }

    function setFrom(text) {
      if (fromEl) fromEl.textContent = text;
    }

    function showFallback(on) {
      if (!fallback) return;
      fallback.hidden = !on;
      canvas.hidden = on;
      if (!on && map) map.invalidateSize();
    }

    function stripAttributionIcons() {
      var box = canvas.querySelector(".leaflet-control-attribution");
      if (!box) return;
      var icons = box.querySelectorAll("svg, img, .leaflet-attribution-flag");
      for (var i = 0; i < icons.length; i++) {
        if (icons[i].parentNode) icons[i].parentNode.removeChild(icons[i]);
      }
    }

    function ensureMap() {
      if (map || !window.L) return;
      map = L.map(canvas, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true
      }).setView([dest.lat, dest.lon], 14);
      if (map.attributionControl && map.attributionControl.setPrefix) {
        map.attributionControl.setPrefix(
          '<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">Leaflet</a>'
        );
      }
      stripAttributionIcons();
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 16,
        attribution: '&copy; Esri, OpenStreetMap'
      }).addTo(map);
      map.createPane("labels");
      map.getPane("labels").style.zIndex = "350";
      map.getPane("labels").style.pointerEvents = "none";
      L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
        maxZoom: 16,
        pane: "labels"
      }).addTo(map);
      endMark = L.marker([dest.lat, dest.lon], {
        icon: L.divIcon({ className: "way-pin way-pin--end", iconSize: [16, 16], iconAnchor: [8, 8] }),
        keyboard: false,
        title: "Клуб"
      }).addTo(map);
      stripAttributionIcons();
    }

    function draw(points) {
      ensureMap();
      showFallback(false);
      if (!map) return;
      if (track) map.removeLayer(track);
      if (line) map.removeLayer(line);
      if (startMark) map.removeLayer(startMark);
      var dash = mode === "pd" ? "3 9" : mode === "mt" ? "1 8" : "12 10";
      track = L.polyline(points, {
        color: "#C6F000",
        weight: 12,
        opacity: 0.22,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(map);
      line = L.polyline(points, {
        color: "#C6F000",
        weight: 4,
        opacity: 1,
        dashArray: dash,
        lineCap: "butt",
        lineJoin: "round"
      }).addTo(map);
      startMark = L.marker(points[0], {
        icon: L.divIcon({ className: "way-pin way-pin--start", iconSize: [14, 14], iconAnchor: [7, 7] }),
        keyboard: false
      }).addTo(map);
      map.fitBounds(line.getBounds(), { padding: [28, 28], maxZoom: 16 });
    }

    function paintYandex() {
      if (!fallback) {
        setStats("Маршрут сейчас не посчитался");
        return;
      }
      showFallback(true);
      fallback.src = yandexWidget(origin, dest, mode);
      setStats("Время и путь — на карте");
    }

    function applyRoute(points, seconds, meters) {
      if (!points || points.length < 2) {
        paintYandex();
        return;
      }
      draw(points);
      setStats(formatStats(seconds, meters));
    }

    function loadValhalla(profile, current) {
      var payload = {
        locations: [
          { lat: origin.lat, lon: origin.lon },
          { lat: dest.lat, lon: dest.lon }
        ],
        costing: profile,
        directions_options: { units: "kilometers" }
      };
      var url = "https://valhalla1.openstreetmap.de/route?json=" + encodeURIComponent(JSON.stringify(payload));
      return fetch(url).then(function (response) {
        if (!response.ok) throw new Error("route");
        return response.json();
      }).then(function (data) {
        if (current !== ticket) return;
        var trip = data && data.trip;
        var summary = trip && trip.summary;
        var legs = trip && trip.legs;
        if (!summary || !legs || !legs.length) throw new Error("empty");
        var points = [];
        legs.forEach(function (leg) {
          if (leg.shape) points = points.concat(decodeShape(leg.shape));
        });
        applyRoute(points, summary.time, summary.length * 1000);
      });
    }

    function loadTransit(current) {
      var url = "https://api.transitous.org/api/v1/plan?fromPlace="
        + origin.lat + "," + origin.lon
        + "&toPlace=" + dest.lat + "," + dest.lon
        + "&numItineraries=1";
      return fetch(url).then(function (response) {
        if (!response.ok) throw new Error("transit");
        return response.json();
      }).then(function (data) {
        if (current !== ticket) return;
        var trip = data && data.itineraries && data.itineraries[0];
        if (!trip || !trip.legs || !trip.legs.length) {
          paintYandex();
          return;
        }
        var points = [];
        var meters = 0;
        trip.legs.forEach(function (leg) {
          var encoded = leg.legGeometry && leg.legGeometry.points;
          var precision = leg.legGeometry && leg.legGeometry.precision;
          var legPoints = encoded ? decodePolyline(encoded, precision || 7) : [];
          var legMeters = Number(leg.distance) || 0;
          if (legPoints.length > 1) {
            var along = pathMeters(legPoints);
            if (!legMeters || along > legMeters * 1.4) legMeters = along;
            points = points.concat(legPoints);
          }
          meters += legMeters;
        });
        applyRoute(points, trip.duration, meters);
      });
    }

    function refresh() {
      var current = ++ticket;
      if (openLink) openLink.href = yandexLink(place, origin, dest, mode);
      setStats("Считаем маршрут…");
      var task = mode === "mt" ? loadTransit(current) : loadValhalla(PROFILES[mode] || "auto", current);
      task.catch(function () {
        if (current !== ticket) return;
        paintYandex();
      });
    }

    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-rtt") || "auto";
        Array.prototype.forEach.call(buttons, function (item) {
          var on = item === btn;
          item.classList.toggle("is-active", on);
          item.setAttribute("aria-pressed", on ? "true" : "false");
        });
        refresh();
      });
    });

    if (geoBtn && navigator.geolocation) {
      geoBtn.addEventListener("click", function () {
        geoBtn.disabled = true;
        setFrom("Определяем место…");
        navigator.geolocation.getCurrentPosition(function (pos) {
          origin = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          setFrom("от вашего местоположения");
          geoBtn.disabled = false;
          refresh();
        }, function () {
          origin = { lat: preset.lat, lon: preset.lon };
          setFrom(preset.label);
          geoBtn.disabled = false;
          refresh();
        }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
      });
    } else if (geoBtn) {
      geoBtn.hidden = true;
    }

    setFrom(preset.label);
    if (!window.L) {
      paintYandex();
      return;
    }
    ensureMap();
    refresh();
  }
})();
