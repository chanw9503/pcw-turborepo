function isTokenExpired(token?: string): boolean {
  if (!token) return true;

  try {
    const payloadSegment = token.split('.')[1];
    if (!payloadSegment) return true;
    const payload = JSON.parse(atob(payloadSegment));
    const exp = payload.exp;
    if (!exp) return true;

    const now = Math.floor(Date.now() / 1000);
    return exp < now;
  } catch {
    return true;
  }
}

export default isTokenExpired;
