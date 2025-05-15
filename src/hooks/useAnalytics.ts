
import { useEffect, useState } from "react";
import { 
  getAnalytics, 
  logEvent, 
  isSupported, 
  setUserId
} from "firebase/analytics";
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit, 
  addDoc, 
  serverTimestamp 
} from "firebase/firestore";
import { db } from "@/lib/firebase";

export type AnalyticsData = {
  pageViews: {
    total: number;
    byPage: Record<string, number>;
  };
  visitors: {
    total: number;
    newUsers: number;
    returningUsers: number;
  };
  timeOnSite: {
    average: number;
    byPage: Record<string, number>;
  };
  deviceInfo: {
    desktop: number;
    mobile: number;
    tablet: number;
  };
};

// Fallback data when Firebase access fails
const mockAnalyticsData: AnalyticsData = {
  pageViews: {
    total: 250,
    byPage: {
      "/": 120,
      "/projects": 80,
      "/contact": 50
    }
  },
  visitors: {
    total: 150,
    newUsers: 100,
    returningUsers: 50
  },
  timeOnSite: {
    average: 90,
    byPage: {
      "/": 120,
      "/projects": 90,
      "/contact": 45
    }
  },
  deviceInfo: {
    desktop: 90,
    mobile: 50,
    tablet: 10
  }
};

export const useAnalytics = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(mockAnalyticsData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Track page view
  useEffect(() => {
    const trackPageView = async () => {
      try {
        const analyticsSupported = await isSupported();
        if (analyticsSupported) {
          const analytics = getAnalytics();
          const path = window.location.pathname;
          
          // Log page view in Analytics
          logEvent(analytics, 'page_view', {
            page_path: path,
            page_title: document.title
          });
          
          // Generate a simple anonymous ID if needed
          const anonymousId = localStorage.getItem('anonymous_user_id') || 
                             `anon_${Math.random().toString(36).substring(2, 15)}`;
          
          // Store ID in localStorage if it's new
          if (!localStorage.getItem('anonymous_user_id')) {
            localStorage.setItem('anonymous_user_id', anonymousId);
          }
          
          try {
            // Store page view in Firestore for dashboard
            await addDoc(collection(db, "pageViews"), {
              path,
              timestamp: serverTimestamp(),
              userAgent: navigator.userAgent,
              userId: anonymousId,
              referrer: document.referrer || 'direct'
            });
          } catch (err) {
            console.error("Error adding page view to Firestore:", err);
            // Continue with analytics even if Firestore fails
          }
        }
      } catch (err) {
        console.error("Error tracking page view:", err);
      }
    };
    
    trackPageView();
  }, []);

  // Fetch analytics data
  useEffect(() => {
    const fetchAnalyticsData = async () => {
      setLoading(true);
      try {
        // Get page views
        const pageViewsSnapshot = await getDocs(collection(db, "pageViews"));
        const pageViews = pageViewsSnapshot.docs.map(doc => doc.data());
        
        // Process data for the dashboard
        const byPage: Record<string, number> = {};
        
        pageViews.forEach(view => {
          const path = view.path || "/";
          byPage[path] = (byPage[path] || 0) + 1;
        });
        
        // Get unique visitors
        const uniqueUserIds = new Set(pageViews.map(view => view.userId));
        
        // Get device info
        const deviceCounts = {
          desktop: 0,
          mobile: 0,
          tablet: 0
        };
        
        pageViews.forEach(view => {
          const userAgent = view.userAgent || "";
          if (/Mobi|Android/i.test(userAgent)) {
            deviceCounts.mobile++;
          } else if (/iPad|Tablet/i.test(userAgent)) {
            deviceCounts.tablet++;
          } else {
            deviceCounts.desktop++;
          }
        });
        
        // Update state with processed data
        setAnalyticsData({
          pageViews: {
            total: pageViews.length,
            byPage
          },
          visitors: {
            total: uniqueUserIds.size,
            newUsers: Math.floor(uniqueUserIds.size * 0.7), // Simulated for now
            returningUsers: Math.floor(uniqueUserIds.size * 0.3) // Simulated for now
          },
          timeOnSite: {
            average: 120, // Simulated average in seconds
            byPage: Object.keys(byPage).reduce((acc, page) => {
              acc[page] = Math.floor(Math.random() * 300); // Simulated for now
              return acc;
            }, {} as Record<string, number>)
          },
          deviceInfo: deviceCounts
        });

        setLoading(false);
      } catch (err) {
        console.error("Error fetching analytics data:", err);
        setError("Failed to load analytics data. Using demo data instead.");
        // Use mock data on error
        setAnalyticsData(mockAnalyticsData);
        setLoading(false);
      }
    };
    
    fetchAnalyticsData();
  }, []);

  return { analyticsData, loading, error };
};
