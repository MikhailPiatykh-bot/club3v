export function MapEmbed({ mapsUrl }: { mapsUrl: string }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-paper-2">
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block aspect-video">
        <img src="/map/zhukova-51.jpg" alt="Карта: проспект Маршала Жукова, 51" width={1000} height={560} className="h-full w-full object-cover" />
      </a>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block px-4 py-3 text-sm font-semibold underline-offset-2 hover:underline">
        Открыть в Яндекс Картах
      </a>
    </div>
  );
}
