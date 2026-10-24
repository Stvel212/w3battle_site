const eventRevisions = new Map();
function withRevision(key, body) {
  if (!body || body.revision !== undefined || !eventRevisions.has(key)) return body;
  return { ...body, revision: eventRevisions.get(key) };
}
function rememberRevision(key, result) {
  if (Number.isSafeInteger(result?.revision)) eventRevisions.set(key, result.revision);
}
function revisionError(error) {
  return ['revision_conflict', 'revision_required'].includes(error?.message)
    ? 'This record changed. Reload the page, review the latest values, and try again.' : null;
}
