export function MapEmbed({ widgetUrl, mapsUrl }: { widgetUrl: string; mapsUrl: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-paper-2">
      <div className="aspect-video">
        <iframe title="Карта: проспект Маршала Жукова, 51" src={widgetUrl} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-sm font-semibold underline-offset-2 hover:underline">
        Открыть в Яндекс Картах
      </a>
    </div>
  );
}
