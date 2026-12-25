// One request for all who ask while it is on its way. A page that is opened draws its panel twice, the second time before the
// answer is there: of two requests the second one found the server busy asking Twitch, was told that nothing is known, and
// the page showed that.
const askStreams = () => STR.loading ||= getJSON('/streams/list', { cache: 'no-store' }).then((r) => r.json()).then((data) => {
  if (!Array.isArray(data.streams)) throw new Error('invalid_stream_response');
  STR.data = data;
  STR.at = Date.now();
  return data;
}).finally(() => { STR.loading = null; });
async function loadStreams() {
  return STR.data && Date.now() - STR.at < 60000 ? STR.data : askStreams();
}
