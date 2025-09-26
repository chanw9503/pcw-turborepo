const isExpiringSoon = (token?: string): boolean => {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
    const exp = payload.exp * 1000;
    return exp - Date.now() < 10 * 60 * 1000; // 10분 미만
  } catch {
    return false;
  }
};

export default isExpiringSoon;
