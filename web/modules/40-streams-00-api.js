async function loadStreams() {
  if (STR.data && Date.now() - STR.at < 60000) return STR.data;
  const response = await getJSON('/streams/list', { cache: 'no-store' });
  const data = await response.json();
  if (!Array.isArray(data.streams)) throw new Error('invalid_stream_response');
  STR.data = data;
  STR.at = Date.now();
  return data;
}
