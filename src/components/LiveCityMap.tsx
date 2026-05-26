/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Maximize2, Minimize2, Radio } from 'lucide-react';

interface MapNode {
  id: string;
  name: string;
  lat: number;
  lng: number;
  type: string;
  contact?: string;
  homelessCount?: number;
  mealsRequired?: number;
  capacity?: number;
  urgencyState?: string;
  category?: string;
}

interface DeliveryTrack {
  id: string;
  donationName: string;
  restaurantName: string;
  ngoName: string;
  progressPercentage: number;
  currentPosition: { lat: number; lng: number };
  status: string;
}

interface LiveCityMapProps {
  nodes: MapNode[];
  activeDeliveries: any[];
  emergencyActive: boolean;
  onNodeSelect?: (node: MapNode) => void;
}

export default function LiveCityMap({ nodes, activeDeliveries, emergencyActive, onNodeSelect }: LiveCityMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const heatLayerRef = useRef<L.LayerGroup | null>(null);
  const routingLayerRef = useRef<L.LayerGroup | null>(null);

  // Focus detail view state & Fullscreen state
  const [selectedPin, setSelectedPin] = useState<MapNode | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize Leaflet targeting Center coordinates of Bengaluru – India’s technology capital
    const initialCenter: [number, number] = [12.9716, 77.5946];
    const initialZoom = 13;

    const map = L.map(mapContainerRef.current, {
      center: initialCenter,
      zoom: initialZoom,
      zoomControl: false,
      attributionControl: false,
      // Enhanced touch-friendly premium gesture controls
      dragging: true,
      inertia: true,
      inertiaDeceleration: 3500,
      inertiaMaxSpeed: 1600,
      easeLinearity: 0.15,
      zoomSnap: 0.1,
      zoomDelta: 0.5,
      wheelPxPerZoomLevel: 60,
      wheelDebounceTime: 40,
      doubleClickZoom: true,
      keyboard: true
    });

    mapInstanceRef.current = map;

    // CartoDB Dark Matter tile server for dark cyberpunk interactive command center layout
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19
    }).addTo(map);

    // Add layers for dynamic grouping
    markersLayerRef.current = L.layerGroup().addTo(map);
    heatLayerRef.current = L.layerGroup().addTo(map);
    routingLayerRef.current = L.layerGroup().addTo(map);

    // Add zoom control at bottom right
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Watch for leaflet container shifts on browser changes
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    if (mapContainerRef.current) {
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      map.remove();
    };
  }, []);

  // Sync / update nodes, heat zones and live simulation vehicles
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !markersLayerRef.current || !heatLayerRef.current || !routingLayerRef.current) return;

    // Clear previous elements
    markersLayerRef.current.clearLayers();
    heatLayerRef.current.clearLayers();
    routingLayerRef.current.clearLayers();

    // 1. RENDER ADVANCED MULTI-LAYERED HEATMAP OVERLAYS
    // Render pulsating heat colors: Blue -> Low demand, Orange -> Moderate, Red -> Critical
    nodes.forEach(node => {
      if (node.type === 'ngo' || node.type === 'emergency_hub') {
        const pop = node.homelessCount || 0;
        const radius = pop * 2.2 + 80; // Radius proportionate to population density
        
        let heatColor = '#38bdf8'; // Blue for low demand
        if (emergencyActive || node.urgencyState === 'critical') {
          heatColor = '#ef4444'; // Red for critical demand
        } else if (node.urgencyState === 'medium') {
          heatColor = '#f97316'; // Orange for moderate demand
        }

        // Inner core hotspot (higher opacity)
        const innerCircle = L.circle([node.lat, node.lng], {
          radius: radius,
          fillColor: heatColor,
          fillOpacity: 0.16,
          color: heatColor,
          weight: 1,
          className: 'animate-pulse-glow-inner'
        });

        // Outer ambient halo (extremely translucent gradient simulator)
        const outerCircle = L.circle([node.lat, node.lng], {
          radius: radius * 2.5,
          fillColor: heatColor,
          fillOpacity: 0.04,
          color: 'transparent',
          weight: 0,
          className: 'animate-pulse-glow-outer'
        });
        
        heatLayerRef.current?.addLayer(innerCircle);
        heatLayerRef.current?.addLayer(outerCircle);
      }
    });

    // 2. RENDER PIN MARKERS (HTML DivIcons with glowing neon rings)
    nodes.forEach(node => {
      // Choose neon marker color based on urgency status or restaurant profile
      let color = '#06b6d4'; // Cyan for restaurants
      if (node.type === 'ngo' || node.type === 'emergency_hub') {
        const isCritical = emergencyActive || node.urgencyState === 'critical';
        color = isCritical ? '#ef4444' : node.urgencyState === 'medium' ? '#f97316' : '#10b981';
      }

      const customDivIcon = L.divIcon({
        className: 'leaflet-custom-div-icon',
        html: `
          <div class="relative flex items-center justify-center w-8 h-8 cursor-pointer group">
            <span class="absolute inline-flex h-8 w-8 rounded-full animate-ping opacity-35" style="background-color: ${color}"></span>
            <span class="absolute inline-flex h-10 w-10 rounded-full opacity-15 filter blur-sm" style="background-color: ${color}"></span>
            <div class="relative w-4 h-4 rounded-full border-2 border-slate-900 shadow-2xl flex items-center justify-center text-[7px] font-extrabold text-white uppercase" style="background-color: ${color}">
              ${node.id}
            </div>
            <div class="absolute top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-950/90 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded shadow-lg text-[9px] font-bold text-slate-200 pointer-events-none transition-colors z-[100]">
              ${node.name}
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([node.lat, node.lng], { icon: customDivIcon });

      // Dynamic Popup styling matching our Immersive/Atmospheric visual identity
      const prepPopupContent = () => {
        if (node.type === 'restaurant') {
          return `
            <div class="p-2 min-w-[210px]" id="popup-${node.id}">
              <div class="flex items-center gap-1.5 mb-1.5">
                <span class="bg-cyan-500/10 text-cyan-400 text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-cyan-500/20">Kitchen Hub</span>
                <span class="text-[10px] text-slate-500 font-mono">${node.id}</span>
              </div>
              <h4 class="font-bold text-[13px] text-slate-100">${node.name}</h4>
              <p class="text-[11px] text-slate-400 mt-1">Contact: ${node.contact}</p>
              <p class="text-[11px] text-slate-400">Class: ${node.category}</p>
            </div>
          `;
        } else {
          return `
            <div class="p-2 min-w-[220px]" id="popup-${node.id}">
              <div class="flex items-center justify-between mb-1.5">
                <span class="bg-red-500/15 text-red-500 text-[9px] uppercase font-extrabold px-2 py-0.5 rounded border border-red-500/25">Humanitarian Shelter</span>
                <span class="text-[10px] text-slate-500 font-mono">${node.id}</span>
              </div>
              <h4 class="font-bold text-slate-100 text-[13px]">${node.name}</h4>
              
              <div class="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/5">
                <div>
                  <span class="text-[9px] text-slate-500 uppercase tracking-widest block font-medium">Deficit Demand</span>
                  <span id="pop-meals" class="text-[11px] font-bold font-mono text-cyan-400">${node.mealsRequired} meals</span>
                </div>
                <div>
                  <span class="text-[9px] text-slate-500 uppercase tracking-widest block font-medium">Homeless Area</span>
                  <span id="pop-count" class="text-[11px] font-bold font-mono text-emerald-400">${node.homelessCount} lives</span>
                </div>
              </div>

              <div class="flex items-center gap-1.5 mt-2.5 pt-1.5 border-t border-white/5 text-[10px]">
                <span class="w-1.5 h-1.5 rounded-full ${node.urgencyState === 'critical' || emergencyActive ? 'bg-red-400 animate-ping' : 'bg-orange-400'}"></span>
                <span class="text-slate-300">Urgency Level: <strong class="text-orange-400 uppercase">${node.urgencyState}</strong></span>
              </div>
            </div>
          `;
        }
      };

      marker.bindPopup(prepPopupContent(), { className: 'custom-leaflet-popup' });
      
      marker.on('click', () => {
        setSelectedPin(node);
        if (onNodeSelect) onNodeSelect(node);
      });

      markersLayerRef.current?.addLayer(marker);
    });

    // 3. RENDER ACTIVE TRACKING DISPATCH VEHICLES AND ROUTES
    activeDeliveries.forEach(del => {
      if (del.status === 'delivered') return;

      // Draw Logic Graph / Route Lines
      if (del.routeNodes && del.routeNodes.length > 1) {
        const latlngs = del.routeNodes
          .map((nodeId: string) => {
            const matchedNode = nodes.find(n => n.id === nodeId);
            return matchedNode ? [matchedNode.lat, matchedNode.lng] as L.LatLngTuple : null;
          })
          .filter((ll: L.LatLngTuple | null): ll is L.LatLngTuple => ll !== null);
        
        if (latlngs.length > 1) {
          const routeLine = L.polyline(latlngs, {
            color: '#06b6d4', // cyan-500
            weight: 3,
            opacity: 0.6,
            dashArray: '8, 8',
            lineJoin: 'round',
            className: 'animate-pulse'
          });
          routingLayerRef.current?.addLayer(routeLine);
        }
      }

      const vehicleIcon = L.divIcon({
        className: 'driving-vehicle-icon',
        html: `
          <div class="flex items-center justify-center bg-slate-900 border border-cyan-400 text-white rounded-full p-2 glow-cyan animate-pulse">
            🚚💨
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      const vehicleMarker = L.marker([del.currentPosition.lat, del.currentPosition.lng], { icon: vehicleIcon });
      vehicleMarker.bindPopup(`
        <div class="p-2 text-xs">
          <p class="font-bold text-cyan-400">Dispatch Simulated: ${del.driverName || 'Dispatch Bot'}</p>
          <p class="text-slate-300 mt-1">Carrying: ${del.donationName}</p>
          <p class="text-slate-400 mt-0.5">Route progress: <strong>${del.progressPercentage}%</strong></p>
        </div>
      `);
      
      routingLayerRef.current?.addLayer(vehicleMarker);
    });

  }, [nodes, activeDeliveries, emergencyActive]);

  return (
    <div 
      id="live-map-wrapper" 
      className={`relative rounded-3xl overflow-hidden glass-panel border border-white/10 shadow-3xl transition-all duration-500 ${
        isFullscreen ? 'fixed inset-4 z-[999]' : 'w-full h-[520px]'
      }`}
    >
      {/* Absolute floating indicators overlay */}
      <div id="map-header-bar" className="absolute top-4 left-4 z-[10] pointer-events-none flex flex-col gap-2">
        <div className="glass-panel px-4 py-2.5 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <div>
            <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">Bengaluru grid</h5>
            <p className="text-[9px] text-slate-400 leading-none mt-0.5">India’s Technology Capital</p>
          </div>
        </div>

        {/* Map Legend */}
        <div className="glass-panel p-3 rounded-xl border border-white/10 backdrop-blur-md shadow-2xl">
          <h6 className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-2 border-b border-white/10 pb-1.5">Map Legend</h6>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Kitchen / Source</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Critical Demand</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.8)]"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Moderate Demand</span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Stable Shelter</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons Panel: Fullscreen Toggle & Radar */}
      <div id="map-controls-panel" className="absolute top-4 right-4 z-[10] flex gap-2">
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-2.5 bg-slate-900/90 hover:bg-slate-800 text-white border border-white/10 rounded-xl backdrop-blur-md cursor-pointer transition-all hover:border-cyan-400/40 shadow-xl"
          title="Toggle Fullscreen Size"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4 text-cyan-400" /> : <Maximize2 className="w-4 h-4 text-cyan-400" />}
        </button>
      </div>

      {/* Floating Tactical Operations Radar scan (Our Minimap Simulator) */}
      <div 
        id="radar-minimap"
        className="absolute bottom-16 left-4 z-[10] bg-slate-950/85 border border-white/10 p-3 rounded-xl hidden md:flex items-center gap-3 backdrop-blur-md pointer-events-none shadow-2xl overflow-hidden"
      >
        <div className="relative w-10 h-10 rounded-full border border-cyan-400/30 flex items-center justify-center overflow-hidden">
          {/* Green Sweep line */}
          <div className="absolute inset-0 bg-transparent rounded-full border-r border-cyan-400/50 animate-spin" style={{ transformOrigin: 'center', animationDuration: '3s' }} />
          <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
        </div>
        <div className="text-left font-mono">
          <span className="text-[8px] text-slate-500 block leading-none uppercase">Grid Telemetry</span>
          <span className="text-[10px] font-bold text-cyan-400 block leading-none mt-0.5">Active Shelters: 7</span>
          <span className="text-[9px] text-emerald-400 block leading-none mt-0.5">Opt Max index: 1.0</span>
        </div>
      </div>

      {/* Primary HTML canvas target for Leaflet */}
      <div
        id="leaflet-canvas-element"
        ref={mapContainerRef}
        className="w-full h-full z-0"
      />

      {/* Selected Node Bottom Drawer (Interactive Popup Details Card) */}
      {selectedPin && (
        <div
          id="map-detail-drawer"
          className="absolute bottom-4 left-4 right-14 z-[10] glass-panel p-4 rounded-2xl border-cyan-500/20 backdrop-blur-xl shadow-2xl flex items-center justify-between text-left"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[9px] py-0.5 px-2 rounded-full uppercase font-bold tracking-wider ${
                selectedPin.type === 'restaurant' ? 'bg-sky-500/20 text-sky-400' : 'bg-red-500/20 text-red-500'
              }`}>
                {selectedPin.type}
              </span>
              <span className="text-[9px] font-mono text-slate-400">Node Identifier: {selectedPin.id}</span>
            </div>
            <h4 className="text-xs md:text-sm font-bold text-white mt-1">{selectedPin.name}</h4>
            <p className="text-[11px] text-slate-400 leading-normal mt-0.5">
              {selectedPin.type === 'restaurant'
                ? `Located in Bengaluru’s central zone. Available for smart surplus allocations and zero-waste pickups.`
                : `Active shelter feeding ${selectedPin.homelessCount} urban citizens. Net deficit requirements estimated at ${selectedPin.mealsRequired} meals.`
              }
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedPin(null)}
              className="text-[10px] bg-white/5 hover:bg-white/10 text-slate-300 px-3 py-1.5 rounded-lg border border-white/10 transition-colors cursor-pointer font-bold uppercase tracking-wider"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
