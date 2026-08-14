export const getStorageData = (key, fallbackData) => {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(fallbackData));
    return fallbackData;
  }
  return JSON.parse(data);
};

export const setStorageData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};