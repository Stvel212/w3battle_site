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
  return body ? j : forumNames(j);
}
// The sections' names come from the database in Russian or English: the other languages find the English ones in the catalogue.
function forumNames(j) {
  const say = (x, k) => x && x[k] && (x[k] = uiText(x[k], x[k]));
  for (const x of [j.section, ...(j.cats || []).flatMap((c) => [c, ...c.sections])]) say(x, "title"), say(x, "desc");
  for (const x of j.results || []) say(x, "secTitle");
  return j;
}
