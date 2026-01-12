import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import StoreStats from "../components/StoreStats";
import OrderChart from "../components/OderChart";
import TopBar from "../components/TopBar";

export default function Dashboard() {
  return (<>
  <div className="ml-20">
      <TopBar/></div>
    <div className="ml-20 p-8 space-y-6">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Today Orders" value={1945} percent="+4.63%" up />
        <StatCard title="Today Revenue"  value={2338}  percent="-2.34%" />
        <StatCard title="Today Customers" value={847} percent="+4.63%" up />
        <StatCard title="Today Visitors" value={23485} percent="-2.34%" />
      </div>

      {/* Charts */}
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div className="bg-white p-4 rounded-xl shadow">
    <SalesChart />
  </div>

  <div className="bg-white p-4 rounded-xl shadow">
    <OrderChart />
  </div>

  <div className="bg-white p-4 rounded-xl shadow">
    <StoreStats />
  </div>
</div>
    </div>
    </>
  );
}
