// One request for all who ask while it is on its way. A page that is opened draws its panel twice, the second time before the
// answer is there: of two requests the second one found the server busy asking Twitch, was told that nothing is known, and
// the page showed that.
const askStreams = () => STR.loading ||= getJSON('/streams/list', { cache: 'no-store' }).then((r) => r.json()).then((data) => {
  if (!Array.isArray(data.streams)) throw new Error('invalid_stream_response');
  STR.data = data;
  STR.at = Date.now();
  return data;
}).finally(() => { STR.loading = null; });
// The server itself keeps an answer for 90 seconds (src/web-stream-status.js): asked sooner it says the same.
async function loadStreams(anew) {
  return !anew && STR.data && Date.now() - STR.at < 90000 ? STR.data : askStreams();
}
