import movingVehicles from "@/assets/moving-vehicles.jpg";

const VehicleMarquee = () => (
  <div className="w-full overflow-hidden bg-navy-dark py-2 border-y border-white/5">
    <div className="flex animate-scroll">
      <img src={movingVehicles} alt="vehicles" className="h-16 md:h-20 w-auto object-cover" />
      <img src={movingVehicles} alt="vehicles" className="h-16 md:h-20 w-auto object-cover" />
      <img src={movingVehicles} alt="vehicles" className="h-16 md:h-20 w-auto object-cover" />
      <img src={movingVehicles} alt="vehicles" className="h-16 md:h-20 w-auto object-cover" />
    </div>
  </div>
);

export default VehicleMarquee;
