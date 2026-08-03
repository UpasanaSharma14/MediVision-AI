import {
    Activity,
    Brain,
    Clock,
    CheckCircle
} from "lucide-react";

import StatCard from "./StatCard";

function StatsGrid() {

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

            <StatCard
                title="Total Scans"
                value="128"
                icon={<Activity className="text-blue-600" />}
            />

            <StatCard
                title="AI Accuracy"
                value="94.8%"
                icon={<Brain className="text-green-600" />}
            />

            <StatCard
                title="Today's Scans"
                value="12"
                icon={<Clock className="text-orange-500" />}
            />

            <StatCard
                title="Last Result"
                value="NORMAL"
                icon={<CheckCircle className="text-emerald-500" />}
            />

        </div>

    );

}

export default StatsGrid;