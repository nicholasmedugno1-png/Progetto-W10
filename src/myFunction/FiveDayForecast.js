export function FiveDayForecast(list = []) {
  const daysMap = new Map();

  list.forEach((item) => {
    if (!item?.dt_txt) return;
    const dateKey = item.dt_txt.split(" ")[0];
    const isNoon = item.dt_txt.includes("12:00:00");

    if (!daysMap.has(dateKey) || isNoon) {
      daysMap.set(dateKey, item);
    }
  });

  return Array.from(daysMap.values()).slice(0, 5);
}