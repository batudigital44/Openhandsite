import eventHtml from '../assets/antalya-dijital-bulusma.html?raw'

const Etkinlik = () => (
  <div className="pt-20 bg-white">
    <iframe
      title="Antalya'nın Dijital Liderleri Buluşuyor"
      srcDoc={eventHtml}
      className="block w-full border-0"
      style={{ height: 'calc(100vh - 5rem)' }}
    />
  </div>
)

export default Etkinlik
