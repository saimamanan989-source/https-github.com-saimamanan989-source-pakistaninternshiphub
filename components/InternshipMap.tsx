import React, { useEffect, useRef } from 'react';
import { Internship } from '../types';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// We declare L as any because it's loaded from CDN in index.html
declare const L: any;

interface Props {
  internships: Internship[];
  onMarkerClick?: (id: string) => void;
  selectedId?: string;
}

export const InternshipMap: React.FC<Props> = ({ internships, onMarkerClick, selectedId }) => {
  const mapRef = useRef<any>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<{[key: string]: any}>({});

  useEffect(() => {
    // Initialize Map
    if (mapContainerRef.current && !mapRef.current) {
      // Default view center of Pakistan
      mapRef.current = L.map(mapContainerRef.current).setView([30.3753, 69.3451], 5);

      // Add OpenStreetMap Tile Layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapRef.current);
    }

    // Cleanup
    return () => {
      // We generally don't destroy the map in React strict mode immediately 
      // to avoid flash, but good practice in production apps.
    };
  }, []);

  // Update Markers
  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach((marker: any) => marker.remove());
    markersRef.current = {};

    internships.forEach(internship => {
      if (internship.coordinates) {
        const { lat, lng } = internship.coordinates;
        
        // Custom Icon color based on selection
        const isSelected = selectedId === internship.id;
        const markerColor = isSelected ? '#000000' : '#2563eb'; // Black if selected, BrandBlue if not

        // Simple HTML icon for custom styling
        const iconHtml = `
          <div style="
            background-color: ${markerColor};
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          "></div>
        `;

        const icon = L.divIcon({
          className: 'custom-div-icon',
          html: iconHtml,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });

        const marker = L.marker([lat, lng], { icon }).addTo(mapRef.current);
        
        // Add popup
        const popupContent = `
          <div class="p-2 min-w-[200px] font-sans">
            <h3 class="font-bold text-sm mb-1 text-gray-900">${internship.title}</h3>
            <p class="text-xs text-gray-600 mb-2">${internship.company}</p>
            <div class="text-xs font-semibold text-green-600 mb-2">${internship.stipend}</div>
            <a href="#/internship/${internship.id}" class="block w-full text-center bg-black text-white text-xs py-1.5 rounded hover:bg-gray-800 transition-colors" onclick="window.location.hash='#/internship/${internship.id}'">
              View Details
            </a>
          </div>
        `;

        marker.bindPopup(popupContent);
        
        marker.on('click', () => {
          if (onMarkerClick) onMarkerClick(internship.id);
        });

        markersRef.current[internship.id] = marker;

        // Open popup if selected
        if (isSelected) {
            marker.openPopup();
        }
      }
    });
  }, [internships, selectedId, onMarkerClick]);

  return (
    <div className="w-full h-full relative z-0">
      <div 
        ref={mapContainerRef} 
        className="w-full h-full bg-gray-100"
        style={{ minHeight: '400px' }}
      ></div>
      <div className="absolute bottom-4 right-4 bg-white p-2 rounded shadow text-xs text-gray-500 z-[400] opacity-80 pointer-events-none">
        OpenStreetMap
      </div>
    </div>
  );
};