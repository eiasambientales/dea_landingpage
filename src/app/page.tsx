import Header from '@/components/layout/header';
import MapContainer from '@/components/map/map-container';

export default function Home() {
  return (
    <div className="flex flex-col h-screen bg-background">
      <Header />
      <main className="flex-1 overflow-hidden">
        <MapContainer />
      </main>
    </div>
  );
}
