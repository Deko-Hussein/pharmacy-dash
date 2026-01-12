import { ShoppingBag, Users, Package, Layers } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";

export default function StoreStats() {
  const stats = [
    {
      label: "Orders",
      value: "1795",
      icon: <ShoppingBag className="w-5 h-5 text-emerald-600" />,
      bg: "bg-emerald-100",
    },
    {
      label: "Customers",
      value: "2327",
      icon: <Users className="w-5 h-5 text-sky-600" />,
      bg: "bg-sky-100",
    },
    {
      label: "Products",
      value: "674",
      icon: <Package className="w-5 h-5 text-pink-600" />,
      bg: "bg-pink-100",
    },
    {
      label: "Categories",
      value: "68",
      icon: <Layers className="w-5 h-5 text-purple-600" />,
      bg: "bg-purple-100",
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 w-full max-w-sm border border-gray-200">
      <h3 className="font-semibold text-lg mb-6 text-gray-800">
        Store Statistics
      </h3>

      <div className="space-y-6">
        {stats.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-xl font-semibold text-gray-800">
                <AnimatedNumber value={item.value} />
              </p>
            </div>

            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.bg}`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
