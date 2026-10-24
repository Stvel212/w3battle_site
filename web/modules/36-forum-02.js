async function FAPI(pathq, body) {
  const sep = pathq.includes("?") ? "&" : "?", r = await fetch("/forum/" + pathq + (body ? "" : sep + "lang=" + lang), body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-cache" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const err = new Error(j && j.error || (r.status === 404 && !j ? "no_service" : "other"));
    throw err.status = r.status, err;
  }
  return j;
}
