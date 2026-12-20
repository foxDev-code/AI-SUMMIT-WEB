import { useEffect, useRef, useState } from "react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";

// Place marker in the map embedded at https://noida.gla.ac.in/contact-us
const campus: L.LatLngTuple = [28.4620728, 77.49348];

export default function CampusMap({reduce}:{reduce:boolean}) {
  const host = useRef<HTMLDivElement>(null);
  const [offline, setOffline] = useState(false);
  useEffect(()=>{
    const node=host.current!;
    const map=L.map(node,{scrollWheelZoom:false,zoomAnimation:!reduce})
      .setView(campus,reduce?17:10);
    map.attributionControl.setPrefix(false);
    const tiles=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
      maxZoom:19,
      attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    tiles.on("load",()=>setOffline(!node.querySelector(".leaflet-tile-loaded")));
    L.marker(campus,{
      title:"GLA University, Greater Noida Campus",
      interactive:false,
      icon:L.divIcon({className:"campusPin",iconSize:[16,16]})
    }).bindTooltip("GLA University<br/>Greater Noida Campus",{
      permanent:true,direction:"top",offset:[0,-16],className:"campusLabel"
    }).addTo(map);
    const observer=new ResizeObserver(()=>map.invalidateSize({pan:false}));
    observer.observe(node);
    const timer=reduce ? undefined : window.setTimeout(()=>{
      map.flyTo(campus,17,{duration:3.1});
    },800);
    return ()=>{
      window.clearTimeout(timer);
      observer.disconnect();
      map.remove();
    };
  },[reduce]);
  return <>
    <div ref={host} className="campusMap" role="region" aria-label="Map of GLA University, Greater Noida Campus"/>
    {offline && <a className="mapOffline" href="https://maps.google.com/?q=28.4620728,77.49348">Map unavailable · Open in Google Maps ↗</a>}
  </>;
}
