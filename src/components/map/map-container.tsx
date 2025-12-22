"use client";

import React, { useState, useEffect, useRef } from 'react';
import OLMap from 'ol/Map';
import View from 'ol/View';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import { fromLonLat } from 'ol/proj';
import VectorLayer from 'ol/layer/Vector';
import VectorSource from 'ol/source/Vector';
import { Feature } from 'ol';
import Point from 'ol/geom/Point';
import { Style, Icon } from 'ol/style';
import 'ol/ol.css';
import { Card } from '@/components/ui/card';

const MapContainer = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<OLMap | null>(null);
  const [vectorSource] = useState(new VectorSource());

  useEffect(() => {
    if (mapRef.current && !map) {
      const markerStyle = new Style({
        image: new Icon({
          anchor: [0.5, 1],
          src: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 10c0 4.4-8 12-8 12s-8-7.6-8-12a8 8 0 0 1 16 0Z" stroke="#3BB9FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="10" r="3" stroke="#3BB9FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'),
          scale: 1.5,
        }),
      });

      const vectorLayer = new VectorLayer({
        source: vectorSource,
        style: markerStyle,
      });

      const initialMap = new OLMap({
        target: mapRef.current,
        layers: [
          new TileLayer({
            source: new OSM(),
          }),
          vectorLayer,
        ],
        view: new View({
          center: fromLonLat([-98.5795, 39.8283]),
          zoom: 4,
        }),
      });

      initialMap.on('click', (evt) => {
        const feature = new Feature(new Point(evt.coordinate));
        vectorSource.addFeature(feature);
      });

      setMap(initialMap);

      return () => {
        if (map) {
          map.setTarget(undefined);
        }
      };
    }
  }, [mapRef, map, vectorSource]);

  return (
    <div className="h-full w-full relative">
      <div ref={mapRef} className="h-full w-full" />
      <Card className="absolute top-4 left-4 bg-background/80 backdrop-blur-sm p-3">
        <p className="text-sm text-foreground">Click on the map to add a marker.</p>
      </Card>
    </div>
  );
};

export default MapContainer;
