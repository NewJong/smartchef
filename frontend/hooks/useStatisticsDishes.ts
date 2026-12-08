import { fetchData } from "@/constants/fetchData";
import { useCallback, useEffect, useState } from "react";
import { StatisticsDish } from "@/interfaces/StatisticsDish";

const useStatisticsDishes = (user_id: number | null, visible: boolean): {
    statisticsDishes: StatisticsDish[];
    loading: boolean;
    error: string | null;
    reload: () => Promise<void>;
} => {
    const [statisticsDishes, setStatisticsDishes] = useState<StatisticsDish[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async () => {
        if (!user_id) {
            setStatisticsDishes([]);
            return;
        }

        setLoading(true);
        setError(null);

        const response: StatisticsDish[] | null = await fetchData(`statistics/get/${user_id}`);
        if (Array.isArray(response)) {
            setStatisticsDishes(response);
        } else {
            setStatisticsDishes([]);
            setError("Failed to fetch statistics");
        }

        setLoading(false);
    }, [user_id]);

    useEffect(() => {
        if (!user_id) {
            setStatisticsDishes([]);
            return;
        }
        if (visible) reload();
    }, [user_id, visible, reload]);

    return { statisticsDishes, loading, error, reload };
};

export default useStatisticsDishes;
