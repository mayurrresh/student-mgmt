export default function StatsCard({label, value, color }) {
    return (
        <div className="bg-white p-5 rounded-xl shadow-md hover:scale-105 transition-all duration-300">
            <p className="text-sm text-black-600">{label}</p>
            <h2 className={`text-3xl font-bold ${color}`}>{value}</h2>
        </div>
    );
}