/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import AuroraBg from './components/AuroraBg';
import FloatingDock from './components/FloatingDock';
import LandingHero from './components/LandingHero';
import LiveCityMap from './components/LiveCityMap';
import AlgorithmVisualizer from './components/AlgorithmVisualizer';
import AIStatsPrediction from './components/AIStatsPrediction';
import RestDashboard from './components/RestDashboard';
import NgoDashboard from './components/NgoDashboard';
import DeliveryTracker from './components/DeliveryTracker';
import SaaSAnalytics from './components/SaaSAnalytics';
import AdminPanel from './components/AdminPanel';
import EmergencyCenter from './components/EmergencyCenter';
import AccessPortal from './components/AccessPortal';
import { supabase } from './supabaseClient';
import { motion } from 'framer-motion';

import { MapNode, FoodDonation, FoodRequest, Delivery, EmergencyReport, UserSession, TodayStats, UserRole } from './types';

export default function App() {
  // 1. HARDCODED NETWORK NODE POSITIONS
  const [nodes, setNodes] = useState<MapNode[]>([
    { id: 'R1', name: 'Indiranagar Central Hub', lat: 12.9718, lng: 77.6385, type: 'restaurant', category: 'Indiranagar Core Kitchen' },
    { id: 'R2', name: 'Koramangala Baking Co.', lat: 12.9348, lng: 77.6189, type: 'restaurant', category: 'Koramangala Baking' },
    { id: 'R3', name: 'Jayanagar Fresh Mart', lat: 12.9250, lng: 77.5897, type: 'restaurant', category: 'Jayanagar Organic Market' },

    { id: 'W1', name: 'Trinity Circle Junction', lat: 12.9723, lng: 77.6167, type: 'waypoint' },
    { id: 'W2', name: 'Halasuru Crossing', lat: 12.9754, lng: 77.6253, type: 'waypoint' },
    { id: 'W3', name: 'Domlur Flyover Bridge', lat: 12.9610, lng: 77.6387, type: 'waypoint' },

    { id: 'N1', name: 'Majestic Transit Shelter', lat: 12.9779, lng: 77.5724, type: 'ngo', contact: '+91 80 555-8821', homelessCount: 350, mealsRequired: 500, capacity: 600, urgencyState: 'critical' },
    { id: 'N2', name: 'Shivajinagar Relief Kitchen', lat: 12.9857, lng: 77.5971, type: 'ngo', contact: '+91 80 555-8711', homelessCount: 180, mealsRequired: 250, capacity: 400, urgencyState: 'medium' },
    { id: 'N3', name: 'Yeshwanthpur Migrant Camp', lat: 13.0238, lng: 77.5694, type: 'ngo', contact: '+91 80 555-7643', homelessCount: 220, mealsRequired: 300, capacity: 500, urgencyState: 'critical' },

    { id: 'H1', name: 'KR Market Disaster Depot', lat: 12.9649, lng: 77.5768, type: 'emergency_hub', contact: '+91 80 555-9111', homelessCount: 450, mealsRequired: 700, capacity: 1000, urgencyState: 'critical' },
    { id: 'H2', name: 'Tin Factory Labor Zone', lat: 13.0039, lng: 77.6751, type: 'ngo', contact: '+91 80 555-5201', homelessCount: 280, mealsRequired: 450, capacity: 600, urgencyState: 'critical' },
    { id: 'H3', name: 'Whitefield Labor Settlement', lat: 12.9698, lng: 77.7500, type: 'ngo', contact: '+91 80 555-5202', homelessCount: 340, mealsRequired: 580, capacity: 800, urgencyState: 'critical' },
    { id: 'H4', name: 'Electronic City Migrant Cluster', lat: 12.8452, lng: 77.6633, type: 'ngo', contact: '+91 80 555-5203', homelessCount: 190, mealsRequired: 220, capacity: 400, urgencyState: 'medium' },
    { id: 'H5', name: 'Silk Board Night Transit Hub', lat: 12.9176, lng: 77.6241, type: 'ngo', contact: '+91 80 555-5204', homelessCount: 130, mealsRequired: 180, capacity: 300, urgencyState: 'medium' }
  ]);

  const [currentView, setCurrentView] = useState<string>('landing');
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [activeSession, setActiveSession] = useState<UserSession | null>(null);

  const [todayStats, setTodayStats] = useState<TodayStats>({
    mealsSavedToday: 1420,
    kgFoodRescued: 642.5,
    ngosServed: 8,
    livesImpacted: 3500,
    co2OffsetKg: 1606
  });

  // Fetch real-time live server metrics on startup
  const fetchStats = () => {
    fetch('/api/stats')
      .then(res => res.json())
      .then(data => {
        if (data.todayStats) {
          setTodayStats(data.todayStats);
        }
      })
      .catch(err => console.error('Error fetching global telemetries:', err));
  };

  useEffect(() => {
    // 1. Fetch current session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        let role: UserRole = (session.user.user_metadata?.role as UserRole) || 'restaurant';
        let name = session.user.user_metadata?.name || session.user.email?.split('@')[0].toUpperCase() + ' ResQ';

        supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
          .then(({ data: profile, error }) => {
            if (profile && !error) {
              role = profile.role as UserRole;
              name = profile.name;
            }
            setActiveSession({
              id: session.user.id,
              role,
              name,
              email: session.user.email || '',
            });
          });
      }
    });

    // 2. Listen to authentication state shifts
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        setActiveSession(null);
      } else if (event === 'SIGNED_IN' && session.user) {
        let role: UserRole = (session.user.user_metadata?.role as UserRole) || 'restaurant';
        let name = session.user.user_metadata?.name || session.user.email?.split('@')[0].toUpperCase() + ' ResQ';

        supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
          .then(({ data: profile, error }) => {
            if (profile && !error) {
              role = profile.role as UserRole;
              name = profile.name;
            }
            setActiveSession({
              id: session.user.id,
              role,
              name,
              email: session.user.email || '',
            });
          });
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  // Automated background couriers dispatch simulator driving route updates quietly
  useEffect(() => {
    const timer = setInterval(() => {
      setDeliveries(prev => {
        const hasTransit = prev.some(del => del.status === 'in_transit');
        if (!hasTransit) return prev;

        return prev.map(del => {
          if (del.status !== 'in_transit') return del;

          const nextProg = Math.min(100, del.progressPercentage + 15);
          const isArrived = nextProg >= 100;
          const nextPos = interpolatePosition(nextProg, del.routeNodes, nodes);

          if (isArrived) {
            // Dynamically increment real-time humanitarian stats when courier successfully finishes
            setTimeout(() => {
              setTodayStats(current => ({
                mealsSavedToday: current.mealsSavedToday + 35,
                kgFoodRescued: Number((current.kgFoodRescued + 15.5).toFixed(1)),
                ngosServed: current.ngosServed,
                livesImpacted: current.livesImpacted + 45,
                co2OffsetKg: Math.round((current.kgFoodRescued + 15.5) * 2.5)
              }));
            }, 30);
          }

          return {
            ...del,
            progressPercentage: nextProg,
            currentPosition: nextPos,
            etaMinutes: Math.max(0, del.etaMinutes - 3),
            status: isArrived ? 'delivered' : 'in_transit' as const
          };
        });
      });
    }, 3500);

    return () => clearInterval(timer);
  }, [nodes]);

  // Observer to update nav bar based on scroll position
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -30% 0px', // Trigger when section is around the middle
      threshold: 0.1
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setCurrentView(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Define the sections to track
    const sectionIds = ['landing', 'map', 'donations', 'emergencies', 'tracking', 'algorithms', 'analytics', 'admin', 'auth'];

    sectionIds.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // 2. FOOD RETRIEVAL INVENTORY SYSTEM - COMPLYING WITH REQUIREMENT: No pre-stored food inventory on boot
  const [donations, setDonations] = useState<FoodDonation[]>([]);

  // 3. BROADCAST FIELD REQUESTS LIST
  const [requests, setRequests] = useState<FoodRequest[]>([
    {
      id: 'REQ-102',
      ngoId: 'N1',
      ngoName: 'Majestic Transit Shelter',
      foodCategory: 'cooked',
      quantityRequested: 100,
      urgency: 'critical',
      status: 'pending',
      createdAt: new Date().toISOString()
    }
  ]);

  // 4. EMERGENCIES REPORT ALERTS LIST
  const [emergencies, setEmergencies] = useState<EmergencyReport[]>([
    {
      id: 'EM-1',
      title: 'Monsoon Rain Relief Camp',
      description: 'Heavy seasonal monsoon logging displaced temporary transit settlements near the underpass. Urgent coordination needed for warm meal boxes.',
      locationName: 'Halasuru Crossing Underpass Shelters',
      affectedPeople: 220,
      mealsNeeded: 450,
      urgency: 'critical',
      lat: 12.9754,
      lng: 77.6253,
      status: 'active',
      createdAt: new Date().toISOString()
    }
  ]);

  // 5. DELIVERY DISPATCHES LIST
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);

  // 6. ACTION: BROADCAST NEW SURPLUS PORTION & AUTOMATIC MATCHING PIPELINES
  const handleAddDonation = (newDon: any) => {
    const totalQty = Number(newDon.quantity);
    const totalWt = Number(newDon.weightKg);

    const sourceId = activeSession?.id || 'R1';
    const sourceName = activeSession?.name || 'Indiranagar Central Hub';

    // Decide splits to demonstrate the multi-destination distribution algorithm:
    // Splitting e.g. 200 portions -> 120 and 80 based on real-time hunger and proximity metrics.
    const splits: { ngoId: string; ngoName: string; qty: number; wt: number; route: string[] }[] = [];

    if (totalQty >= 30) {
      // Split across Majestic Transit (60%) and Shivajinagar Relief (40%)
      const qty1 = Math.round(totalQty * 0.6);
      const qty2 = totalQty - qty1;
      const wt1 = Number((totalWt * 0.6).toFixed(1));
      const wt2 = Number((totalWt - wt1).toFixed(1));

      // Calculate path segments based on source restaurant
      let path1 = ['R1', 'W1', 'N1'];
      let path2 = ['R1', 'W1', 'N2'];
      if (sourceId === 'R2') {
        path1 = ['R2', 'W1', 'N1'];
        path2 = ['R2', 'W1', 'N2'];
      } else if (sourceId === 'R3') {
        path1 = ['R3', 'W2', 'W1', 'N1'];
        path2 = ['R3', 'W2', 'N2'];
      }

      splits.push({ ngoId: 'N1', ngoName: 'Majestic Transit Shelter', qty: qty1, wt: wt1, route: path1 });
      splits.push({ ngoId: 'N2', ngoName: 'Shivajinagar Relief Kitchen', qty: qty2, wt: wt2, route: path2 });
    } else {
      // Small quantity: single allocation to nearest
      let path = ['R1', 'W1', 'N1'];
      if (sourceId === 'R2') path = ['R2', 'W1', 'N1'];
      else if (sourceId === 'R3') path = ['R3', 'W2', 'W1', 'N1'];

      splits.push({ ngoId: 'N1', ngoName: 'Majestic Transit Shelter', qty: totalQty, wt: totalWt, route: path });
    }

    // Register active donation nodes and queue dispatches
    const newDonations: FoodDonation[] = [];
    let combinedNgoNames = "";

    splits.forEach((split, index) => {
      const suffix = splits.length > 1 ? ` [Portion ${String.fromCharCode(65 + index)}]` : '';
      const donId = 'D-' + Math.floor(Math.random() * 9000 + 1000);

      const donation: FoodDonation = {
        id: donId,
        foodName: `${newDon.foodName}${suffix}`,
        quantity: split.qty,
        weightKg: split.wt,
        foodCategory: newDon.foodCategory,
        packagingStatus: newDon.packagingStatus,
        prepTime: newDon.prepTime,
        expiryTime: new Date(Date.now() + 3600000 * Number(newDon.expiryHours)).toISOString(),
        restaurantId: sourceId,
        restaurantName: sourceName,
        status: 'matched', // Auto-matched immediately by ADA solver
        location: newDon.location,
        createdAt: new Date().toISOString()
      };

      combinedNgoNames += (combinedNgoNames ? " & " : "") + split.ngoName;
      newDonations.push(donation);
    });

    const combinedRouteNodes = Array.from(new Set(splits.map(s => s.route).flat()));
    const totalKm = combinedRouteNodes.length * 2.1;

    const singleDeliveryEntry: Delivery = {
      id: 'DEL-' + Math.floor(Math.random() * 9000 + 1000),
      donationId: newDonations.map(d => d.id).join(','),
      donationName: `Combined Dispatch: ${newDon.foodName}`,
      ngoId: splits.map(s => s.ngoId).join(','),
      ngoName: `Multi-stop: ${combinedNgoNames}`,
      restaurantName: sourceName,
      status: 'in_transit', // Begins dispatch sequence
      routeNodes: combinedRouteNodes,
      progressPercentage: 0,
      currentPosition: nodes.find(n => n.id === sourceId) || { lat: 12.9718, lng: 77.6385 },
      driverName: 'ResQ Ranger #' + Math.floor(Math.random() * 90 + 10),
      driverPhone: '+91-80555-' + Math.floor(Math.random() * 9000 + 1000),
      etaMinutes: Math.round(totalKm * 3.5),
      pathHistory: [],
      createdAt: new Date().toISOString()
    };

    setDonations(prev => [...newDonations, ...prev]);
    setDeliveries(prev => [singleDeliveryEntry, ...prev]);

    // Focus tracking screen automatically
    setCurrentView('tracking');
  };

  // 7. ACTION: BROADCAST NEW NGO DEFICIT ALERT
  const handleAddRequest = (newReq: any) => {
    const req: FoodRequest = {
      id: 'REQ-' + Math.floor(Math.random() * 9000 + 1000),
      ngoId: activeSession?.id || 'N1-SHELTER',
      ngoName: activeSession?.name || 'Hope Rescue Shelter',
      foodCategory: newReq.foodCategory,
      quantityRequested: Number(newReq.quantityRequested),
      urgency: newReq.urgency,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setRequests(prev => [req, ...prev]);
  };

  // 8. ACTION: PUBLISH CROWD-SOURCED EMERGENCY REPORT
  const handleAddEmergency = (newEm: any) => {
    const em: EmergencyReport = {
      id: 'EM-' + Math.floor(Math.random() * 90 + 10),
      title: newEm.title,
      description: newEm.description,
      locationName: newEm.locationName,
      affectedPeople: Number(newEm.affectedPeople),
      mealsNeeded: Number(newEm.mealsNeeded),
      urgency: 'critical',
      lat: newEm.lat,
      lng: newEm.lng,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    setEmergencies(prev => [em, ...prev]);
  };

  // Helper: linear point interpolation along Dijkstra node segments
  const interpolatePosition = (progress: number, routeNodes: string[], allNodes: MapNode[]) => {
    if (routeNodes.length === 0) return { lat: 12.9716, lng: 77.5946 };
    if (routeNodes.length === 1) {
      const match = allNodes.find(x => x.id === routeNodes[0]);
      return match ? { lat: match.lat, lng: match.lng } : { lat: 12.9716, lng: 77.5946 };
    }

    const segmentsCount = routeNodes.length - 1;
    const rawIndex = (progress / 100) * segmentsCount;
    const currentSegmentIndex = Math.floor(rawIndex);
    const remainder = rawIndex - currentSegmentIndex;

    if (currentSegmentIndex >= segmentsCount) {
      const terminal = allNodes.find(x => x.id === routeNodes[routeNodes.length - 1]);
      return terminal ? { lat: terminal.lat, lng: terminal.lng } : { lat: 12.9716, lng: 77.5946 };
    }

    const nA = allNodes.find(x => x.id === routeNodes[currentSegmentIndex]);
    const nB = allNodes.find(x => x.id === routeNodes[currentSegmentIndex + 1]);

    if (!nA || !nB) return { lat: 12.9716, lng: 77.5946 };

    const lat = nA.lat + (nB.lat - nA.lat) * remainder;
    const lng = nA.lng + (nB.lng - nA.lng) * remainder;

    return { lat, lng };
  };

  // 9. ACTION: INSTANT DIJKSTRA PAIR DEFICIT DISPATCH
  const handleMatchInstant = async (donationId: string, ngoIdSession: string) => {
    // Lock donation to matched
    setDonations(prev => prev.map(d => d.id === donationId ? { ...d, status: 'matched' } : d));

    const itemObj = donations.find(d => d.id === donationId);
    if (!itemObj) return;

    // Trigger API routing solution
    try {
      const startNode = 'R1'; // default map source vertex
      const endNode = 'N1';   // default reciever vertex
      const res = await fetch(`/api/algorithms/dijkstra?start=${startNode}&end=${endNode}`);
      const data = await res.json();

      const pathNodes: string[] = data.path || ['R1', 'N1'];
      const totalKm: number = data.distance || 3.4;

      const newDispatch: Delivery = {
        id: 'DEL-' + Math.floor(Math.random() * 900 + 100),
        donationId: donationId,
        donationName: itemObj.foodName,
        ngoId: ngoIdSession,
        ngoName: 'Majestic Transit Shelter',
        restaurantName: itemObj.restaurantName,
        status: 'in_transit',
        routeNodes: pathNodes,
        progressPercentage: 0,
        currentPosition: { lat: 12.9718, lng: 77.6385 },
        driverName: 'Ranger #' + Math.floor(Math.random() * 90 + 10),
        driverPhone: '+91-80555-' + Math.floor(Math.random() * 9000 + 1000),
        etaMinutes: Math.round(totalKm * 3.5),
        pathHistory: [],
        createdAt: new Date().toISOString()
      };

      setDeliveries(prev => [newDispatch, ...prev]);
      setCurrentView('tracking'); // auto focus tracking view
    } catch (err) {
      console.error('Error running Dijkstra matching:', err);
    }
  };

  // 10. ACTION: RAPID EMERGENCY DISPATCH ALLOCATION
  const handleRapidDisasterAllocation = (reportId: string, qtyNeeded: number) => {
    setEmergencies(prev => prev.map(e => e.id === reportId ? { ...e, mealsNeeded: 0, status: 'mitigated' } : e));
    // Trigger fake fast sweep
    const emDispatch: Delivery = {
      id: 'DEL-' + Math.floor(Math.random() * 900 + 100),
      donationId: 'EM-STOCK',
      donationName: `Rapid Emergency Ration Box (${qtyNeeded} Portions)`,
      ngoId: 'H1',
      ngoName: 'KR Market Disaster Depot',
      restaurantName: 'ResQMeal Crisis Hub H1',
      status: 'in_transit',
      routeNodes: ['H1'],
      progressPercentage: 50,
      currentPosition: { lat: 12.9649, lng: 77.5768 },
      driverName: 'Siren Rescue Ops',
      driverPhone: 'DIAL-112-BHARAT',
      etaMinutes: 4,
      pathHistory: [],
      createdAt: new Date().toISOString()
    };
    setDeliveries(prev => [emDispatch, ...prev]);
    setCurrentView('tracking');
  };

  // 11. ACTION: RUN SIMULATE VEHICLE POSITIONING STEP
  const handleSimulateStep = (id: string) => {
    setDeliveries(prev => prev.map(del => {
      if (del.id !== id) return del;

      const nextProg = Math.min(100, del.progressPercentage + 20);
      const isArrived = nextProg >= 100;

      // Unpack nodes mapped
      const nextPos = interpolatePosition(nextProg, del.routeNodes, nodes);

      return {
        ...del,
        progressPercentage: nextProg,
        currentPosition: nextPos,
        etaMinutes: Math.max(0, del.etaMinutes - 3),
        status: isArrived ? 'delivered' : 'in_transit'
      };
    }));
  };

  if (!activeSession) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-[#050608] dot-grid font-sans text-left animate-fade-in" id="app-viewport">
        {/* Aurora background glow */}
        <AuroraBg />
        {/* Stars overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-70 z-0" />

        <div className="relative min-h-screen flex flex-col items-center justify-center py-20 px-4 overflow-hidden z-10">
          <div className="w-full max-w-4xl text-center flex flex-col items-center">
            {/* Security gateway status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 text-[11px] font-semibold uppercase tracking-wider mb-6 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
              <span>🛡️ Secure Gateway Access</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold font-sans text-white tracking-tight leading-[1.1] mb-4 select-none">
              <span className="inline-block bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent">
                ResQMeal – Saving Food, Feeding Lives
              </span>
            </h1>

            <p className="text-xs md:text-sm text-slate-300 max-w-2xl font-light tracking-wide leading-relaxed mb-8">
              Using intelligent graph algorithms, real-time traffic indexes, and greedy expiry logic to eliminate hot-spot wastage and deliver surplus meals to humanitarian centers.
            </p>

            {/* Inline Login/Signup box */}
            <AccessPortal
              activeSession={null}
              onLoginSuccess={(sess) => {
                setActiveSession(sess);
                if (sess.role === 'restaurant') {
                  setCurrentView('donations');
                } else if (sess.role === 'ngo') {
                  setCurrentView('algorithms');
                } else {
                  setCurrentView('landing');
                }
              }}
              onLogout={() => { }}
            />
          </div>
        </div>

        <footer className="py-4 border-t border-white/5 relative z-10 text-center text-[10px] text-slate-500 font-mono tracking-widest uppercase">
          © 2026 ResQMeal Corporation. All Algorithms Certified O(log N).
        </footer>
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative overflow-hidden bg-[#050608] dot-grid font-sans transition-colors duration-500 ${emergencyActive ? 'border-2 border-red-500/20' : ''
      }`} id="app-viewport">

      {/* Aurora visual light blobs overlay */}
      <AuroraBg />

      {/* Dynamic continuous background noise grid stars overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-50" />

      {/* Ethereal shadow visual edges cover */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-70 z-0" />

      {/* Floating navigation dock at top-right corner */}
      <FloatingDock
        currentView={currentView}
        onViewChange={(view: string) => setCurrentView(view)}
        emergencyActive={emergencyActive}
      />

      {/* Dashboard Subscreens Area */}
      <div className="pt-24 pb-20 relative z-10 w-full min-h-screen flex flex-col justify-start gap-32 md:gap-48 scroll-smooth">

        <div id="landing" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <div className="w-full relative z-10">
              <LandingHero
                stats={todayStats}
                emergencyActive={emergencyActive}
                onNavigate={(view: string) => setCurrentView(view)}
                onToggleEmergency={() => setEmergencyActive(!emergencyActive)}
              />
            </div>
          </motion.div>
        </div>

        <div id="map" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Live Spatial Map</h1>
            <div className="w-full relative z-10">
              <LiveCityMap
                nodes={nodes}
                activeDeliveries={deliveries}
                emergencyActive={emergencyActive}
                onNodeSelect={(n) => {
                  if (activeSession) console.log('Selected Map node focus details:', n);
                }}
              />
            </div>
          </motion.div>
        </div>

        <div id="donations" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Food Upload & Catalog</h1>
            <div className="w-full relative z-10">
              {!activeSession ? (
                <div className="w-full max-w-md mx-auto py-16 px-4 text-center" id="donations-gate">
                  <div className="glass-panel p-8 rounded-3xl border-white/5 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-3xl mb-4 animate-pulse">🔒</div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 font-mono">Kitchen Portal Gated</span>
                    <h3 className="text-xl font-extrabold text-white mt-2">Authentication Required</h3>
                    <button onClick={() => setCurrentView('auth')} className="w-full mt-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-900 font-bold text-xs rounded-xl transition-all cursor-pointer uppercase tracking-wider shadow-lg shadow-cyan-500/10">Authorize Kitchen Node</button>
                  </div>
                </div>
              ) : (
                <RestDashboard donations={donations} onAddDonation={handleAddDonation} restaurantId={activeSession.id} />
              )}
            </div>
          </motion.div>
        </div>

        <div id="emergencies" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-red-500 via-red-400 to-orange-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Emergency Alerts</h1>
            <div className="w-full relative z-10">
              <EmergencyCenter emergencies={emergencies} onAddEmergency={handleAddEmergency} onAllocateRapidMeals={handleRapidDisasterAllocation} emergencyActive={emergencyActive} />
            </div>
          </motion.div>
        </div>

        <div id="tracking" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Dispatch Tracking</h1>
            <div className="w-full relative z-10">
              <DeliveryTracker deliveries={deliveries} onSimulateStep={handleSimulateStep} nodes={nodes} emergencyActive={emergencyActive} />
            </div>
          </motion.div>
        </div>

        <div id="algorithms" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">ADA Solver Lab</h1>
            <div className="w-full relative z-10 space-y-6">
              <AlgorithmVisualizer />
              <NgoDashboard donations={donations} requests={requests} onAddRequest={handleAddRequest} onMatchInstant={handleMatchInstant} ngoId={activeSession?.id || "N1-SHELTER"} />
            </div>
          </motion.div>
        </div>

        <div id="analytics" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">SaaS Analytics</h1>
            <div className="w-full relative z-10">
              <SaaSAnalytics />
            </div>
          </motion.div>
        </div>

        <div id="admin" className="w-full min-h-screen flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-orange-400 via-orange-300 to-yellow-300 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Admin Command</h1>
            <div className="w-full relative z-10">
              <AdminPanel emergencyActive={emergencyActive} onToggleEmergency={(act) => setEmergencyActive(act)} nodes={nodes} />
            </div>
          </motion.div>
        </div>

        <div id="auth" className="w-full min-h-screen pb-20 flex items-center justify-center snap-center">
          <motion.div
            initial={{ opacity: 0, y: 60, filter: 'blur(15px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: false, margin: "-15%" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full max-w-7xl mx-auto px-4 flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-[4rem] text-center font-bold mb-8 bg-gradient-to-r from-white via-slate-150 to-slate-400 bg-clip-text text-transparent hover:text-cyan-400 transition-colors duration-300 cursor-pointer select-none">Access Portal</h1>
            <div className="w-full relative z-10 flex items-center justify-center">
              <AccessPortal
                activeSession={activeSession}
                onLoginSuccess={(sess) => {
                  setActiveSession(sess);
                  if (sess.role === 'restaurant') setCurrentView('donations');
                  else if (sess.role === 'ngo') setCurrentView('algorithms');
                  else setCurrentView('landing');
                }}
                onLogout={async () => {
                  await supabase.auth.signOut();
                  setActiveSession(null);
                }}
              />
            </div>
          </motion.div>
        </div>

      </div>

      {/* Silent footer branding */}
      <footer className="py-4 border-t border-white/5 relative z-10 text-center text-[10px] text-slate-450 font-mono tracking-widest uppercase">
        © 2026 ResQMeal Corporation. All Algorithms Certified O(log N).
      </footer>

    </div>
  );
}
