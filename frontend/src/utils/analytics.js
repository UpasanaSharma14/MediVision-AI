export function processWeeklyData(scans) {
  const now = new Date();
  
  // Set to end of today
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  
  // Start of current 7-day period (Today + 6 previous days)
  const startOfCurrentPeriod = new Date(endOfToday.getTime() - 7 * 24 * 60 * 60 * 1000 + 1);
  
  // Start of previous 7-day period
  const startOfPreviousPeriod = new Date(startOfCurrentPeriod.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Initialize the days array (order: oldest to today)
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  let chartData = [];
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date(endOfToday.getTime() - i * 24 * 60 * 60 * 1000);
    chartData.push({
      name: days[d.getDay()],
      scans: 0,
      dateStr: d.toDateString() // useful for debugging
    });
  }

  let currentTotal = 0;
  let previousTotal = 0;

  if (Array.isArray(scans)) {
    scans.forEach(scan => {
      // Backend returns UTC, create Date object
      const scanDate = new Date(scan.created_at || new Date());
      const scanTime = scanDate.getTime();

      if (scanTime >= startOfCurrentPeriod.getTime() && scanTime <= endOfToday.getTime()) {
        currentTotal++;
        // Find which day bucket it belongs to
        const dayIndex = days[scanDate.getDay()];
        // Because of multiple same day names in a 7-day span (none), we can just match name
        const bucket = chartData.find(d => d.name === dayIndex);
        if (bucket) {
          bucket.scans++;
        }
      } else if (scanTime >= startOfPreviousPeriod.getTime() && scanTime < startOfCurrentPeriod.getTime()) {
        previousTotal++;
      }
    });
  }

  let trend = 0;
  if (previousTotal === 0) {
    trend = currentTotal > 0 ? 100 : 0;
  } else {
    trend = Math.round(((currentTotal - previousTotal) / previousTotal) * 100);
  }

  const isPositive = trend >= 0;
  const trendText = isPositive ? `+${trend}%` : `${trend}%`;

  return { chartData, trendText, isPositive };
}
