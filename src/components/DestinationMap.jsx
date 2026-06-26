import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useEffect } from 'react'

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.5/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.5/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.5/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
})

export default function DestinationMap({ position, label }) {
  useEffect(() => {
    document.body.classList.add('leaflet-touch');
    return () => document.body.classList.remove('leaflet-touch')
  }, [])

  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-4">
      <h3 className="text-xl font-semibold text-white">Interactive map</h3>
      <p className="mt-2 text-sm text-slate-400">Pinpoint your destination and enjoy the local region.</p>
      <MapContainer center={position} zoom={5} scrollWheelZoom={false} className="mt-5 h-80 w-full rounded-[1.5rem]">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={position} icon={markerIcon}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
